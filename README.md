03222223# Dice.tech Marketing Website

**India's Most Holistic Spend Management Ecosystem** — premium light theme, Next.js 14 (App Router), Tailwind CSS, Framer Motion, TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Structure

- **Homepage** (`/`) — Hero, Trusted By, Problem, Product Tabs, Stats, Dice vs Ramp/Brex, How It Works, Testimonials, Integrations, CTA
- **Products** — `/products/expense`, `/products/procurement`, `/products/accounts-payable`, `/products/travel`, `/products/payments`
- **Solutions** — `/solutions/finance-teams`, `/solutions/enterprises`, `/solutions/manufacturing`, `/solutions/fmcg`
- **Other** — `/integrations`, `/customers`, `/pricing`, `/about`, `/blog`, `/contact`
- **SEO / GEO** — `public/llms.txt`, `public/sitemap.xml`, `public/robots.txt`, root metadata + JSON-LD in `src/app/layout.tsx`

## Design

- **Theme:** Premium light (CSS variables in `src/app/globals.css`)
- **Colors:** Primary `#FF5C00`, secondary `#7B2FFF`, accent `#00C896`, gold `#E5A800`
- **Fonts:** Clash Display (headings), Satoshi (body) via Fontshare

## Video placeholders

- Hero: replace dashboard mockup in `src/components/home/HeroSection.tsx` with `/videos/hero-demo.mp4`
- Product tabs: `src/components/home/ProductTabs.tsx` — `/videos/product-walkthrough.mp4`
- How it works: `src/components/home/HowItWorks.tsx` — YouTube embed ID

Put video files in `public/videos/`.
