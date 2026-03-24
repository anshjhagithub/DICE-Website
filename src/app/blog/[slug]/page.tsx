import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { SharedDarkBackground } from "@/components/shared/SharedDarkBackground";

interface BlogPost {
  id: string;
  title: string;
  content: string;
  keywords: string[];
  createdAt: string;
  slug: string;
}

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const dir = path.join(process.cwd(), "public", "generated");
  if (!fs.existsSync(dir)) return null;

  const files = fs.readdirSync(dir);
  for (const filename of files) {
    if (filename.startsWith("blog-") && filename.endsWith(".json")) {
      try {
        const content = fs.readFileSync(path.join(dir, filename), "utf-8");
        const blog: BlogPost = JSON.parse(content);
        if (blog.slug === slug) {
          return blog;
        }
      } catch (e) {
        console.error("Error parsing blog file:", filename, e);
      }
    }
  }
  return null;
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const blog = await getBlogPost(params.slug);
  
  if (!blog) {
    return {
      title: "Blog Post Not Found",
      description: "This blog post could not be found.",
    };
  }

  return {
    title: `${blog.title} | Dice Blog`,
    description: blog.content.substring(0, 150) + "...",
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const blog = await getBlogPost(params.slug);

  if (!blog) {
    return (
      <main className="relative min-h-screen">
        <SharedDarkBackground />
        <div className="relative z-10">
          <section className="pt-28 lg:pt-32 pb-12 bg-gradient-to-br from-dice-primary/20 via-dice-secondary/20 to-transparent">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div>
                <Link href="/blog" className="text-dice-primary font-medium text-sm hover:underline mb-6 inline-block">
                  ← Back to Blog
                </Link>
                <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
                  Blog Not Found
                </h1>
                <p className="text-white/70 text-lg">
                  The blog post you're looking for doesn't exist.
                </p>
              </div>
            </div>
          </section>
          <article className="pb-16 lg:pb-24 bg-section-dark border-y border-white/10">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl p-8 lg:p-10 bg-white/5 border border-white/15 shadow-glow-lg backdrop-blur-sm">
                <div className="prose prose-dice max-w-none">
                  <p className="text-white/80">
                    Try uploading some content to generate a new blog post, or go back to the blog list.
                  </p>
                </div>
                <div className="mt-12 pt-8 border-t border-white/15">
                  <Link href="/blog" className="inline-flex items-center gap-2 text-dice-primary font-semibold hover:underline">
                    ← Back to Blog
                  </Link>
                </div>
              </div>
            </div>
          </article>
          <SectionCTA primaryLabel="Book a Demo" />
        </div>
      </main>
    );
  }

  const publishDate = new Date(blog.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="relative min-h-screen">
      <div className="relative z-10">
        {/* Beautiful Hero Section for the Blog Title */}
        <section className="pt-28 lg:pt-40 pb-16 bg-gradient-to-br from-dice-primary/10 via-white to-dice-secondary/10 border-b border-dice-border/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/blog" className="text-dice-primary font-medium text-sm hover:underline mb-6 inline-block">
              ← Back to Blog
            </Link>
            <div className="flex flex-wrap gap-2 mb-6">
              {blog.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/80 text-dice-primary border border-dice-primary/20 shadow-sm"
                >
                  {keyword}
                </span>
              ))}
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-dice-black mb-6 leading-tight">
              {blog.title}
            </h1>
            <div className="flex items-center gap-4 text-dice-black/60">
              <time dateTime={blog.createdAt}>{publishDate}</time>
              <span>•</span>
              <span>By Dice AI</span>
            </div>
          </div>
        </section>

        {/* Content Section using Tailwind Typography */}
        <article className="py-16 lg:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg prose-dice max-w-none hover:prose-a:text-dice-primary prose-a:transition-colors">
              <ReactMarkdown>{blog.content}</ReactMarkdown>
            </div>
            <div className="mt-16 pt-8 border-t border-dice-border/30">
              <Link href="/blog" className="inline-flex items-center gap-2 text-dice-primary font-semibold hover:underline">
                ← Back to All Posts
              </Link>
            </div>
          </div>
        </article>

        <SectionCTA primaryLabel="Book a Demo" />
      </div>
    </main>
  );
}
