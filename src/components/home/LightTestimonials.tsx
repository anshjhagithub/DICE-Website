"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "CFO, TechCorp India",
    company: "Fortune 500 Company",
    content: "Dice has transformed our entire financial operations. We've reduced processing time by 80% and improved compliance significantly. The AI agents are game-changers.",
    rating: 5,
    avatar: "RK"
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Finance Director",
    company: "Manufacturing Leader",
    content: "The unified platform approach is brilliant. From expenses to procurement to payments, everything works seamlessly. Best investment we've made.",
    rating: 5,
    avatar: "PS"
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "VP Finance",
    company: "Startup Unicorn",
    content: "Dice scaled perfectly with our growth. The automation features saved us countless hours and the compliance engine gives us peace of mind.",
    rating: 5,
    avatar: "AP"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "Controller",
    company: "Healthcare Giant",
    content: "The GST compliance features alone make Dice worth it. Combined with the AI-powered expense management, it's a complete solution.",
    rating: 5,
    avatar: "SR"
  },
  {
    id: 5,
    name: "Vikram Malhotra",
    role: "Finance Head",
    company: "Retail Chain",
    content: "Vendor management has never been easier. The automated workflows and real-time visibility have transformed our procurement process.",
    rating: 5,
    avatar: "VM"
  }
];

export function LightTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Loved by Finance Teams
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See what leading finance professionals say about their experience with Dice.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {TESTIMONIALS[currentIndex].avatar}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  {/* Quote */}
                  <div className="relative mb-6">
                    <Quote className="absolute -top-4 -left-4 w-8 h-8 text-indigo-200" />
                    <p className="text-lg text-gray-700 leading-relaxed italic">
                      {TESTIMONIALS[currentIndex].content}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4 justify-center md:justify-start">
                    {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Author */}
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">
                      {TESTIMONIALS[currentIndex].name}
                    </div>
                    <div className="text-gray-600">
                      {TESTIMONIALS[currentIndex].role} • {TESTIMONIALS[currentIndex].company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:border-indigo-300 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-indigo-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:border-indigo-300 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </motion.button>
          </div>

          {/* Auto-play toggle */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              {isAutoPlaying ? "Pause" : "Play"} auto-scroll
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
