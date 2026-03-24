from __future__ import annotations

import argparse
import dataclasses
import html
import re
import sys
import time
import urllib.parse
import urllib.robotparser
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from typing import Iterable

import requests


USER_AGENT = "dice-tech-scraper/1.0 (+offline-markdown-export)"


SKIP_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".webp",
    ".svg",
    ".ico",
    ".pdf",
    ".zip",
    ".rar",
    ".7z",
    ".mp3",
    ".mp4",
    ".webm",
    ".mov",
    ".avi",
    ".m4a",
    ".wav",
    ".css",
    ".js",
    ".map",
    ".woff",
    ".woff2",
    ".ttf",
    ".eot",
}


def _now_utc_iso() -> str:
    # ISO-like but stable and filesystem-safe-ish for human reading.
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())


def _strip_fragment(url: str) -> str:
    parts = urllib.parse.urlsplit(url)
    return urllib.parse.urlunsplit((parts.scheme, parts.netloc, parts.path, parts.query, ""))


def _looks_like_asset(url: str) -> bool:
    path = urllib.parse.urlsplit(url).path.lower()
    for ext in SKIP_EXTENSIONS:
        if path.endswith(ext):
            return True
    return False


def _same_site(url: str, site_netloc: str) -> bool:
    try:
        netloc = urllib.parse.urlsplit(url).netloc.lower()
    except Exception:
        return False
    return netloc == site_netloc.lower()


def _normalize_page_url(url: str) -> str:
    url = _strip_fragment(url.strip())
    # Normalize scheme and hostname casing.
    parts = urllib.parse.urlsplit(url)
    scheme = parts.scheme.lower() or "https"
    netloc = parts.netloc.lower()
    path = parts.path or "/"
    # Keep query (some sites use it for content pages).
    return urllib.parse.urlunsplit((scheme, netloc, path, parts.query, ""))


def _normalize_discovered_href(page_url: str, href: str | None) -> str | None:
    if not href:
        return None
    href = href.strip()
    if not href or href.startswith("#"):
        return None
    lowered = href.lower()
    if lowered.startswith(("mailto:", "tel:", "javascript:", "data:")):
        return None
    abs_href = urllib.parse.urljoin(page_url, href)
    abs_href = _strip_fragment(abs_href)
    try:
        parts = urllib.parse.urlsplit(abs_href)
    except Exception:
        return None
    if parts.scheme and parts.scheme not in {"http", "https"}:
        return None
    return _normalize_page_url(abs_href)


def _extract_xml_text(resp: requests.Response) -> str:
    # Some sitemaps ship with a leading BOM or odd whitespace.
    text = resp.text
    return text.lstrip("\ufeff").strip()


def _iter_sitemap_locs(xml_text: str) -> tuple[str, list[str]]:
    """
    Returns (kind, locs) where kind is "sitemapindex" or "urlset".
    """
    root = ET.fromstring(xml_text)
    tag = root.tag.split("}")[-1].lower()

    def findall_local(name: str) -> Iterable[ET.Element]:
        # Support namespaces by searching for local-name.
        # ElementTree has limited XPath; this approach is robust enough here.
        for el in root.iter():
            if el.tag.split("}")[-1].lower() == name.lower():
                yield el

    if tag == "sitemapindex":
        locs = []
        for sitemap in findall_local("sitemap"):
            for loc in sitemap:
                if loc.tag.split("}")[-1].lower() == "loc" and (loc.text or "").strip():
                    locs.append(loc.text.strip())
        return "sitemapindex", locs

    if tag == "urlset":
        locs = []
        for url in findall_local("url"):
            for loc in url:
                if loc.tag.split("}")[-1].lower() == "loc" and (loc.text or "").strip():
                    locs.append(loc.text.strip())
        return "urlset", locs

    # Some providers return <rss> or other wrappers; treat as empty.
    return tag, []


def discover_sitemaps(session: requests.Session, base_url: str) -> list[str]:
    base = base_url.rstrip("/")
    candidates: list[str] = []

    robots_url = f"{base}/robots.txt"
    try:
        r = session.get(robots_url, timeout=20)
        if r.status_code == 200:
            for line in r.text.splitlines():
                if line.lower().startswith("sitemap:"):
                    sm = line.split(":", 1)[1].strip()
                    if sm:
                        candidates.append(sm)
    except Exception:
        pass

    candidates.extend(
        [
            f"{base}/sitemap.xml",
            f"{base}/sitemap_index.xml",
            f"{base}/sitemap-index.xml",
            f"{base}/wp-sitemap.xml",
        ]
    )

    # Dedup while preserving order.
    seen = set()
    out = []
    for c in candidates:
        c = _normalize_page_url(c)
        if c not in seen:
            seen.add(c)
            out.append(c)
    return out


def collect_urls_from_sitemaps(
    session: requests.Session,
    sitemap_urls: list[str],
    site_netloc: str,
    *,
    max_sitemaps: int = 200,
) -> tuple[list[str], list[str]]:
    """
    Returns (page_urls, problems)
    """
    visited = set()
    pages: list[str] = []
    problems: list[str] = []

    queue = list(sitemap_urls)
    while queue and len(visited) < max_sitemaps:
        sm_url = queue.pop(0)
        if sm_url in visited:
            continue
        visited.add(sm_url)

        try:
            r = session.get(sm_url, timeout=30, allow_redirects=True)
            if r.status_code != 200:
                problems.append(f"sitemap {sm_url} -> HTTP {r.status_code}")
                continue
            xml_text = _extract_xml_text(r)
            kind, locs = _iter_sitemap_locs(xml_text)

            if kind == "sitemapindex":
                for loc in locs:
                    loc = _normalize_page_url(loc)
                    if _same_site(loc, site_netloc):
                        queue.append(loc)
                continue

            if kind == "urlset":
                for loc in locs:
                    loc = _normalize_page_url(loc)
                    if not _same_site(loc, site_netloc):
                        continue
                    if _looks_like_asset(loc):
                        continue
                    pages.append(loc)
                continue

            problems.append(f"sitemap {sm_url} -> unsupported root <{kind}>")
        except Exception as e:
            problems.append(f"sitemap {sm_url} -> error {type(e).__name__}: {e}")

    # Dedup pages while preserving order.
    seen_pages = set()
    deduped = []
    for p in pages:
        if p not in seen_pages:
            seen_pages.add(p)
            deduped.append(p)
    return deduped, problems


class HtmlToMarkdown(HTMLParser):
    def __init__(self, page_url: str):
        super().__init__(convert_charrefs=True)
        self.page_url = page_url
        self._out: list[str] = []
        self.links: set[str] = set()
        self._ignore_depth = 0
        self._in_pre = 0
        self._anchor_href: str | None = None
        self._anchor_text: list[str] | None = None

    def _push(self, s: str) -> None:
        if not s:
            return
        self._out.append(s)

    def _newline(self, n: int = 1) -> None:
        self._out.append("\n" * n)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        if tag in {"script", "style", "noscript", "svg", "canvas"}:
            self._ignore_depth += 1
            return

        if tag == "pre":
            self._in_pre += 1
            self._newline(2)
            self._push("```")
            self._newline(1)
            return

        if self._ignore_depth > 0:
            return

        if tag in {"br"}:
            self._newline(1)
            return

        if tag in {"p", "div", "section", "article", "main", "header", "footer"}:
            self._newline(2)
            return

        if tag in {"ul", "ol"}:
            self._newline(2)
            return

        if tag == "li":
            self._newline(1)
            self._push("- ")
            return

        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            level = int(tag[1])
            self._newline(2)
            self._push("#" * level + " ")
            return

        if tag == "a":
            href = None
            for k, v in attrs:
                if k.lower() == "href":
                    href = v
                    break
            norm = _normalize_discovered_href(self.page_url, href)
            if norm:
                self.links.add(norm)
            self._anchor_href = href
            self._anchor_text = []
            return

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if tag in {"script", "style", "noscript", "svg", "canvas"}:
            if self._ignore_depth > 0:
                self._ignore_depth -= 1
            return

        if tag == "pre":
            if self._in_pre > 0:
                self._in_pre -= 1
            self._newline(1)
            self._push("```")
            self._newline(2)
            return

        if self._ignore_depth > 0:
            return

        if tag == "a" and self._anchor_text is not None:
            text = "".join(self._anchor_text)
            text = html.unescape(text)
            text = re.sub(r"\s+", " ", text).strip()
            href = self._anchor_href or ""
            href = href.strip()
            if href:
                abs_href = urllib.parse.urljoin(self.page_url, href)
                abs_href = _strip_fragment(abs_href)
                if text:
                    self._push(f"[{text}]({abs_href})")
                else:
                    self._push(abs_href)
            else:
                if text:
                    self._push(text)
            self._anchor_href = None
            self._anchor_text = None
            return

        if tag in {"p", "div", "section", "article", "main"}:
            self._newline(2)
            return

        if tag in {"li"}:
            self._newline(1)
            return

        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self._newline(2)
            return

    def handle_data(self, data: str) -> None:
        if self._ignore_depth > 0:
            return

        if not data:
            return

        if self._in_pre > 0:
            # Keep original spacing inside fenced blocks.
            self._push(data)
            return

        cleaned = html.unescape(data)
        cleaned = re.sub(r"\s+", " ", cleaned)
        cleaned = cleaned.strip()
        if not cleaned:
            return

        if self._anchor_text is not None:
            self._anchor_text.append(cleaned)
            return

        # Add spacing if needed.
        if self._out:
            prev = self._out[-1]
            if prev and not prev.endswith(("\n", " ", "(", "[", "-", "#")):
                self._push(" ")
        self._push(cleaned)

    def to_markdown(self) -> str:
        text = "".join(self._out)
        # Normalize excessive blank lines.
        text = re.sub(r"\n{4,}", "\n\n\n", text)
        return text.strip() + "\n"


@dataclasses.dataclass
class PageResult:
    url: str
    final_url: str | None
    status_code: int | None
    title: str | None
    markdown: str | None
    discovered_links: list[str]
    error: str | None


TITLE_RE = re.compile(r"<title[^>]*>(.*?)</title>", re.IGNORECASE | re.DOTALL)


def _extract_title(html_text: str) -> str | None:
    m = TITLE_RE.search(html_text)
    if not m:
        return None
    title = html.unescape(m.group(1))
    title = re.sub(r"\s+", " ", title).strip()
    return title or None


def scrape_page(session: requests.Session, url: str, *, delay_s: float = 0.0) -> PageResult:
    try:
        r = session.get(url, timeout=45, allow_redirects=True)
        if delay_s > 0:
            time.sleep(delay_s)
        ctype = (r.headers.get("content-type") or "").lower()
        if "text/html" not in ctype:
            return PageResult(
                url=url,
                final_url=r.url,
                status_code=r.status_code,
                title=None,
                markdown=None,
                discovered_links=[],
                error=f"non-html content-type: {ctype or 'unknown'}",
            )
        if r.status_code != 200:
            return PageResult(
                url=url,
                final_url=r.url,
                status_code=r.status_code,
                title=None,
                markdown=None,
                discovered_links=[],
                error=f"http {r.status_code}",
            )
        title = _extract_title(r.text)
        parser = HtmlToMarkdown(page_url=r.url)
        parser.feed(r.text)
        md = parser.to_markdown()
        if not md.strip():
            return PageResult(
                url=url,
                final_url=r.url,
                status_code=r.status_code,
                title=title,
                markdown=None,
                discovered_links=sorted(parser.links),
                error="empty extracted content",
            )
        return PageResult(
            url=url,
            final_url=r.url,
            status_code=r.status_code,
            title=title,
            markdown=md,
            discovered_links=sorted(parser.links),
            error=None,
        )
    except Exception as e:
        return PageResult(
            url=url,
            final_url=None,
            status_code=None,
            title=None,
            markdown=None,
            discovered_links=[],
            error=f"{type(e).__name__}: {e}",
        )


def build_robot_parser(base_url: str) -> urllib.robotparser.RobotFileParser:
    rp = urllib.robotparser.RobotFileParser()
    rp.set_url(base_url.rstrip("/") + "/robots.txt")
    try:
        rp.read()
    except Exception:
        # If robots can't be fetched, treat as allow-all for our purposes.
        pass
    return rp


def is_allowed(rp: urllib.robotparser.RobotFileParser, url: str) -> bool:
    try:
        return rp.can_fetch(USER_AGENT, url)
    except Exception:
        return True


def write_markdown_report(
    out_path: str,
    base_url: str,
    sitemap_urls: list[str],
    sitemap_problems: list[str],
    results: list[PageResult],
    skipped: list[str],
) -> None:
    ok = [r for r in results if r.error is None and r.markdown]
    bad = [r for r in results if r.error is not None]

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(f"# dice.tech — Full Site Scrape (markdown)\n\n")
        f.write(f"> Generated from `{base_url}` on `{_now_utc_iso()}`.\n\n")
        f.write("## Summary\n\n")
        f.write(f"- **Pages scraped (ok)**: {len(ok)}\n")
        f.write(f"- **Pages failed**: {len(bad)}\n")
        f.write(f"- **Pages skipped (robots/assets/out-of-scope)**: {len(skipped)}\n")
        f.write(f"- **Sitemaps checked**: {len(sitemap_urls)}\n\n")

        if sitemap_urls:
            f.write("## Sitemaps\n\n")
            for sm in sitemap_urls:
                f.write(f"- `{sm}`\n")
            f.write("\n")

        if sitemap_problems:
            f.write("## Sitemap issues\n\n")
            for p in sitemap_problems:
                f.write(f"- {p}\n")
            f.write("\n")

        if bad:
            f.write("## Page failures\n\n")
            for r in bad:
                f.write(f"- `{r.url}`: {r.error}\n")
            f.write("\n")

        if skipped:
            f.write("## Skipped URLs\n\n")
            for u in skipped:
                f.write(f"- `{u}`\n")
            f.write("\n")

        f.write("---\n\n")
        f.write("## Pages\n\n")

        for r in ok:
            title = r.title or "(no title)"
            final = r.final_url or r.url
            f.write(f"### {title}\n\n")
            f.write(f"- **URL**: `{final}`\n")
            if r.final_url and r.final_url != r.url:
                f.write(f"- **Original URL**: `{r.url}`\n")
            f.write("\n")
            f.write(r.markdown or "")
            f.write("\n---\n\n")


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Scrape dice.tech via sitemap and export to a single markdown file."
    )
    ap.add_argument("--base-url", default="https://dice.tech", help="Base site URL")
    ap.add_argument(
        "--output",
        default="dice-tech-full-scrape.md",
        help="Output markdown filename (written in current directory unless absolute)",
    )
    ap.add_argument(
        "--max-pages",
        type=int,
        default=0,
        help="Safety limit (0 = no limit)",
    )
    ap.add_argument(
        "--delay",
        type=float,
        default=0.0,
        help="Polite delay between requests in seconds",
    )
    args = ap.parse_args()

    base_url = args.base_url.rstrip("/")
    site_netloc = urllib.parse.urlsplit(base_url).netloc.lower()

    session = requests.Session()
    session.headers.update(
        {
            "User-Agent": USER_AGENT,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        }
    )

    print(f"Discovering sitemaps for {base_url} ...")
    sitemap_urls = discover_sitemaps(session, base_url)
    print(f"Candidate sitemaps: {len(sitemap_urls)}")

    print("Collecting URLs from sitemaps ...")
    page_urls, sitemap_problems = collect_urls_from_sitemaps(session, sitemap_urls, site_netloc)
    print(f"Discovered pages from sitemap: {len(page_urls)}")

    rp = build_robot_parser(base_url)
    skipped: list[str] = []
    results: list[PageResult] = []

    def should_enqueue(u: str) -> bool:
        if not _same_site(u, site_netloc):
            return False
        if _looks_like_asset(u):
            return False
        if not is_allowed(rp, u):
            return False
        return True

    seeds = page_urls or [_normalize_page_url(base_url + "/")]
    queue: list[str] = []
    seen: set[str] = set()

    def enqueue(u: str) -> None:
        u = _normalize_page_url(u)
        if u in seen:
            return
        seen.add(u)
        if should_enqueue(u):
            queue.append(u)
        else:
            skipped.append(u)

    for u in seeds:
        enqueue(u)

    print("Fetching pages (sitemap + discovered internal links) ...")
    while queue:
        if args.max_pages and len(results) >= args.max_pages:
            print(f"Reached max-pages={args.max_pages}, stopping crawl.")
            break
        u = queue.pop(0)
        print(f"[{len(results)+1}] {u} (queue: {len(queue)})")
        res = scrape_page(session, u, delay_s=args.delay)
        results.append(res)
        if res.final_url:
            seen.add(_normalize_page_url(res.final_url))

        # BFS expand with discovered internal links
        for link in res.discovered_links:
            if not link:
                continue
            if link in seen:
                continue
            if should_enqueue(link):
                enqueue(link)
            else:
                # Mark as seen so we don't keep reconsidering it from many pages.
                seen.add(link)
                skipped.append(link)

    out_path = args.output
    print(f"Writing markdown to {out_path} ...")
    write_markdown_report(out_path, base_url, sitemap_urls, sitemap_problems, results, skipped)
    print("Done.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

