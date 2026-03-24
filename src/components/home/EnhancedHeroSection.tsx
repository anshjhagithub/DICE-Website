"use client";

import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, Shield, Zap, ChevronDown, Play } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

// Unsplash image URLs for dynamic backgrounds
const unsplashImages = [
  {
    url: "https://images.unsplash.com/photo-1611225216996-9b7c3b6e2a8?w=1920&q=80",
    title: "Modern Finance Dashboard",
    category: "technology"
  },
  {
    url: "https://images.unsplash.com/photo-1551285801-5d7d4b8b7b3?w=1920&q=80",
    title: "Business Analytics",
    category: "business"
  },
  {
    url: "https://images.unsplash.com/photo-1460925859211-0ab152a82a5a?w=1920&q=80",
    title: "Corporate Office",
    category: "corporate"
  },
  {
    url: "https://images.unsplash.com/photo-1451187580451-2568523786b6?w=1920&q=80",
    title: "Data Visualization",
    category: "data"
  }
];

export function EnhancedHeroSection() {
  const { scrollYProgress } = useScroll();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);
  
  // Parallax and 3D effects
  const heroY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -120]));
  const titleY = useSpring(useTransform(scrollYProgress, [0, 0.5], [0, -60]));
  const subtitleY = useSpring(useTransform(scrollYProgress, [0, 0.3], [0, -40]));
  const ctaY = useSpring(useTransform(scrollYProgress, [0, 0.2], [0, -20]));

  // Intersection observer for scroll animations
  useInView(ref, { once: true });

  // Auto-rotate images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % unsplashImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      ref={ref}
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden"
    >
      {/* Animated background with Unsplash images */}
      <div className="absolute inset-0">
        {unsplashImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{
              opacity: currentImageIndex === index ? 1 : 0,
              scale: currentImageIndex === index ? 1 : 1.3,
              rotate: currentImageIndex === index ? 0 : 5,
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${image.url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
        
        {/* Glassmorphism overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 backdrop-blur-xl"
        />
      </div>

      {/* 3D floating elements with glassmorphism */}
      <motion.div
        animate={{
          rotateY: [0, 360],
          rotateZ: [0, 10, -10, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 left-20 w-32 h-32"
      >
        <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-4"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 180, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
          delay: 2,
        }}
        className="absolute top-40 right-20 w-24 h-24"
      >
        <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-3"
          >
            <TrendingUp className="w-6 h-6 text-white" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute bottom-32 left-32 w-28 h-28"
      >
        <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl p-3"
          >
            <Shield className="w-6 h-6 text-white" />
          </motion.div>
        </div>
      </motion.div>

      {/* Main content with glassmorphism */}
      <motion.div 
        style={{ y: heroY }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 flex items-center justify-center min-h-screen px-4"
      >
        <div className="max-w-6xl mx-auto text-center">
          {/* Glassmorphism card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl p-12 max-w-4xl mx-auto"
          >
            {/* Animated badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered</span>
            </motion.div>

            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Transform Your
              <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Corporate Spend
              </span>
              <br />
              Management
            </motion.h1>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto"
            >
              India's first AI-driven spend orchestration platform. 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-semibold">
                500K+ employees, 150K+ vendors, $1.5B+ processed annually
              </span>
            </motion.p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-6 items-center justify-center"
            >
              <Link href="#demo">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 group"
                >
                  <Play className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  Try AI Demo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </Link>

              <Link href="#capabilities">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300"
                >
                  Explore Features
                  <ChevronDown className="w-5 h-5 ml-2" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
              className="w-2 h-2 bg-white/40 rounded-full"
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
