"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Calendar, Tag, ChevronRight, RefreshCw, BookOpen } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  content: string;
  keywords: string[];
  createdAt: string;
  slug: string;
}

export function BlogList() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchBlogs = useCallback(async (isManual = false) => {
    if (isManual) setIsRefreshing(true);
    try {
      const res = await fetch("/api/blog-list");
      if (res.ok) {
        const data = await res.json();
        setBlogs(data.blogs || []);
      }
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  // Handle polling for new blogs
  useEffect(() => {
    const interval = setInterval(() => {
      fetchBlogs();
    }, 15000); // Polling every 15 seconds for responsiveness

    return () => clearInterval(interval);
  }, [fetchBlogs]);

  if (loading && blogs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dice-primary mb-4"></div>
        <p className="text-dice-black/50 font-medium">Loading the latest insights...</p>
      </div>
    );
  }

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-dice-primary/5 to-white border-y border-dice-border/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl lg:text-5xl text-dice-black mb-6">
              Enterprise Level <span className="text-dice-primary">Insights</span>
            </h2>
            <p className="text-dice-black/70 text-lg leading-relaxed">
              Real-time blog posts curated by our experts,
              tailored for the modern Indian enterprise landscape.
            </p>
          </div>
          <button
            onClick={() => fetchBlogs(true)}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-dice-border/50 text-dice-black/70 hover:text-dice-primary hover:border-dice-primary/30 transition-all shadow-sm group"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
            <span className="text-sm font-semibold">Refresh List</span>
          </button>
        </div>

        <AnimatePresence mode="popLayout">
          {blogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogs.map((blog, i) => (
                <motion.div
                  key={blog.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.1, 0.5) }}
                >
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="group flex flex-col h-full bg-white rounded-3xl border border-dice-border/40 overflow-hidden hover:border-dice-primary/40 hover:shadow-2xl hover:shadow-dice-primary/5 transition-all duration-500 relative"
                  >
                    {/* Decorative Gradient Top Bar */}
                    <div className="h-1.5 w-full bg-gradient-to-r from-dice-primary via-dice-secondary to-dice-primary bg-[length:200%_auto] group-hover:bg-right transition-all duration-1000" />

                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-xl bg-dice-primary/10 text-dice-primary">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold tracking-wider uppercase text-dice-black/40">Blog Post</span>
                      </div>

                      <h3 className="font-display font-bold text-2xl text-dice-black mb-4 group-hover:text-dice-primary transition-colors line-clamp-2 leading-tight">
                        {blog.title}
                      </h3>

                      <p className="text-dice-black/60 text-base mb-8 line-clamp-3 leading-relaxed flex-1">
                        {/* {blog.content.split("\n").find(l => l.trim().length > 20)?.replace(/[#*]/g, '') || "Click to read the full AI-generated insights on this topic."} */}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {blog.keywords.slice(0, 3).map((keyword) => (
                          <span
                            key={keyword}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight bg-dice-muted/50 text-dice-black/60 border border-dice-border/30 group-hover:bg-dice-primary/5 group-hover:text-dice-primary group-hover:border-dice-primary/20 transition-colors"
                          >
                            <Tag className="w-3 h-3" />
                            {keyword}
                          </span>
                        ))}
                      </div>

                      <div className="pt-6 border-t border-dice-border/30 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-dice-black/40">
                          <Calendar className="w-4 h-4" />
                          <span className="text-xs font-medium">
                            {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-dice-primary font-bold text-sm transform group-hover:translate-x-1 transition-transform">
                          Read Now
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 px-6 rounded-3xl bg-dice-muted/30 border-2 border-dashed border-dice-border/50"
            >
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <BookOpen className="w-8 h-8 text-dice-primary/40" />
              </div>
              <h3 className="font-display font-bold text-2xl text-dice-black mb-3">No blogs generated yet</h3>
              <p className="text-dice-black/50 max-w-sm mx-auto mb-8">
                Insights will appear here once you upload content or provide a prompt.
              </p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-2 font-bold text-dice-primary hover:underline transition-all"
              >
                Start Generating <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}