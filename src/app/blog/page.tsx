import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { BlogUpload } from "@/components/blog/BlogUpload";
import { BlogList } from "@/components/blog/BlogList";
import { ChevronRight, Sparkles, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Dice Blog | Spend Management & Finance Insights",
  description: "Expert insights on spend management, procurement, expense automation, and finance for Indian enterprises.",
};

const FEATURED_POSTS = [
  { slug: "dice-vs-ramp-india", title: "Ramp vs Dice: Why Indian Enterprises Choose Dice", category: "Comparison" },
  { slug: "expense-management-india", title: "Best Expense Management Software in India 2025", category: "Automation" },
  { slug: "gst-expense-compliance", title: "How to Automate GST Compliance in Expense Reports", category: "Compliance" },
];

export default function BlogPage() {
  return (
    <main className="relative min-h-screen bg-white">
      <div className="relative z-10">
        {/* Modern Premium Hero Section */}
        <section className="relative pt-32 lg:pt-48 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/5 via-white to-dice-secondary/5 -z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,92,0,0.03)_0,transparent_70%)] -z-10" />
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dice-primary/10 text-dice-primary text-sm font-bold mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Finance Insights</span>
            </div>
            <h1 className="font-display font-bold text-5xl lg:text-7xl text-dice-black mb-8 leading-[1.1] tracking-tight">
              The Dice <span className="text-dice-primary">Blog</span>
            </h1>
            <p className="text-xl lg:text-2xl text-dice-black/70 mb-12 max-w-3xl mx-auto leading-relaxed">
              Stay ahead with the latest trends in spend orchestration, P2P automation, and corporate finance for the digital-first Indian economy.
            </p>
          </div>
        </section>

        {/* AI Content Engine Section - Higher prominence */}
        <section className="py-12 -mt-10 relative z-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <BlogUpload />
          </div>
        </section>

        {/* Featured Content Grid */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-12">
              <div className="p-2 rounded-lg bg-orange-500/10 text-orange-600">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <h2 className="font-display font-bold text-2xl lg:text-3xl text-dice-black">
                Featured Knowledge
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURED_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group p-8 rounded-3xl bg-dice-muted/30 border border-dice-border/40 hover:bg-white hover:border-dice-primary/30 hover:shadow-2xl hover:shadow-dice-primary/5 transition-all duration-500 flex flex-col h-full"
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-dice-primary mb-4 block">
                    {post.category}
                  </span>
                  <h3 className="font-display font-bold text-xl text-dice-black group-hover:text-dice-primary transition-colors mb-6 leading-tight flex-1">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-dice-black/40 font-bold text-xs group-hover:text-dice-primary transition-colors">
                    READ ARTICLE
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Feed Section */}
        <BlogList />

        <SectionCTA />
      </div>
    </main>
  );
}
