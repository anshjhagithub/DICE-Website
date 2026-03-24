"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  { 
    quote: "Dice streamlined our operations in 5 years. Customization, paperless processes, and instant approvals improved efficiency. We handle 14-15K invoices monthly on Dice, reducing manual audits from 45 days to just 1 day. Our every penny spent is recorded on Dice.", 
    name: "Nandish", 
    role: "DTDC", 
    company: "Logistics Leader",
    storyHref: "/customers/dtdc",
    rating: 5,
    avatar: "ND"
  },
  { 
    quote: "The Dice application is fantastic. We gained expertise in P2P vendor management and simplified buying. Automated ERP entries with OCR validation have eliminated manual work and prevented duplicate invoices. Controlling duplicate contracts ensures 100% accounting accuracy.", 
    name: "Venugopal Kode", 
    role: "Tiger Analytics",
    company: "Data Analytics",
    storyHref: "/customers/tiger-analytics",
    rating: 5,
    avatar: "VK"
  },
  { 
    quote: "Dice automated our manual expense reporting & reimbursements eliminating paperwork. Our large workforce submits reports and receives branch-specific reimbursements. The platform ensures policy compliance, identifies duplicate bills, and verifies fuel costs with GPS tracking — all in one place.", 
    name: "Maharshi Rituraj", 
    role: "Chaitanya",
    company: "Financial Services",
    storyHref: "/customers/chaitanya",
    rating: 5,
    avatar: "MR"
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateInView animation="fade-up" className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What our customers say
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Real results from Indian enterprises who transformed their finance operations.
          </p>
        </AnimateInView>

        {/* Carousel */}
        <div className="relative">
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-4xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-slate-700 p-8 lg:p-12"
                >
                  <div className="flex flex-col lg:flex-row gap-8 items-center">
                    {/* Quote */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-4">
                        <Quote className="w-8 h-8 text-orange-400" />
                        <div className="flex gap-1">
                          {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                      
                      <blockquote className="text-xl lg:text-2xl text-white/90 leading-relaxed mb-6">
                        "{TESTIMONIALS[currentIndex].quote}"
                      </blockquote>
                      
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-purple-400 flex items-center justify-center text-white font-bold">
                          {TESTIMONIALS[currentIndex].avatar}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{TESTIMONIALS[currentIndex].name}</div>
                          <div className="text-slate-400">{TESTIMONIALS[currentIndex].role} · {TESTIMONIALS[currentIndex].company}</div>
                        </div>
                      </div>
                      
                      {TESTIMONIALS[currentIndex].storyHref && (
                        <Link 
                          href={TESTIMONIALS[currentIndex].storyHref} 
                          className="inline-flex items-center gap-2 mt-4 text-orange-400 font-semibold hover:text-orange-300 transition-colors"
                        >
                          Read full story →
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToPrevious}
              className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? "w-8 bg-orange-400" 
                      : "bg-slate-600 hover:bg-slate-500"
                  }`}
                />
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToNext}
              className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white hover:bg-slate-700 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Auto-play toggle */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-slate-400 hover:text-white text-sm transition-colors"
            >
              {isAutoPlaying ? "Pause" : "Play"} auto-scroll
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
