"use client";

import Link from "next/link";
import { ArrowRight, CreditCard, FileText, TrendingUp, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { DotGlobeHero } from "@/components/ui/globe-hero";

export function HeroSection() {
  return (
    <DotGlobeHero
      rotationSpeed={0.004}
      className="bg-transparent relative overflow-hidden"
    >
      {/* Deep sky base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#000008] via-[#05050f] to-[#0a0118]" />

      {/* Horizon glow — the signature horizon hero effect */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: "55%" }}
      >
        {/* Core horizon light */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: "140%",
            height: "100%",
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, #FF5C00 0%, #c73a00 18%, #7B2FFF44 45%, transparent 70%)",
          }}
        />
        {/* Secondary purple aurora */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: "120%",
            height: "80%",
            background:
              "radial-gradient(ellipse 90% 50% at 50% 100%, #7B2FFF55 0%, #3d0099 25%, transparent 60%)",
            mixBlendMode: "screen",
          }}
        />
        {/* Bright horizon line */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: "100%",
            height: "3px",
            background:
              "linear-gradient(90deg, transparent 0%, #FF5C00 30%, #FFa040 50%, #FF5C00 70%, transparent 100%)",
            boxShadow: "0 0 40px 8px #FF5C00, 0 0 120px 20px #FF5C0055",
          }}
        />
        {/* Atmospheric haze above horizon */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: "80%",
            height: "50%",
            background:
              "radial-gradient(ellipse 70% 80% at 50% 100%, #FF8C3344 0%, transparent 70%)",
            filter: "blur(24px)",
          }}
        />
      </div>

      {/* Floating UI Cards */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Expense Card */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-1/4 left-1/4 w-32 h-20 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-3"
        >
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-orange-400" />
            <div className="text-xs text-white/80">
              <div className="font-semibold">₹24,500</div>
              <div className="text-white/60">Expense</div>
            </div>
          </div>
        </motion.div>

        {/* Invoice Card */}
        <motion.div
          animate={{ 
            y: [0, -8, 0],
            rotate: [0, -1, 1, 0]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-1/3 right-1/3 w-36 h-20 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-3"
        >
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            <div className="text-xs text-white/80">
              <div className="font-semibold">3 Pending</div>
              <div className="text-white/60">Invoices</div>
            </div>
          </div>
        </motion.div>

        {/* Dashboard Card */}
        <motion.div
          animate={{ 
            y: [0, -12, 0],
            rotate: [0, 1, -1, 0]
          }}
          transition={{ 
            duration: 7, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/3 left-1/3 w-40 h-24 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-3"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <div className="text-xs text-white/80 font-semibold">Savings</div>
            </div>
            <div className="text-lg font-bold text-white">18.4%</div>
            <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" />
            </div>
          </div>
        </motion.div>

        {/* AI Agent Card */}
        <motion.div
          animate={{ 
            y: [0, -6, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute top-1/2 right-1/4 w-32 h-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-lg border border-purple-500/30 p-3"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <div className="text-xs text-white/80">
              <div className="font-semibold">AI Active</div>
              <div className="text-white/60">Processing</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Star field dots */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 1.5 + 0.5 + "px",
              height: Math.random() * 1.5 + 0.5 + "px",
              top: Math.random() * 60 + "%",
              left: Math.random() * 100 + "%",
              opacity: Math.random() * 0.6 + 0.1,
              animation: `pulse ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 4 + "s",
            }}
          />
        ))}
      </div>

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Content — positioned in the upper-center sky area above the horizon */}
      <div
        className="relative z-10 text-center max-w-5xl mx-auto px-6"
        style={{
          paddingTop: "clamp(5rem, 14vh, 9rem)",
          paddingBottom: "clamp(12rem, 30vh, 20rem)",
        }}
      >
        <div className="space-y-7">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-md shadow-sm">
            <div className="flex gap-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-dice-primary animate-pulse" />
              <div
                className="w-1.5 h-1.5 rounded-full bg-dice-secondary animate-pulse"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="w-1.5 h-1.5 rounded-full bg-dice-accent animate-pulse"
                style={{ animationDelay: "300ms" }}
              />
            </div>
            <span className="text-xs font-semibold text-white/70">
              500K+ employees · 150K+ vendors · ₹12,000 Cr+ processed
            </span>
            <Link
              href="/customers"
              className="text-xs font-bold text-dice-primary hover:underline flex items-center gap-1"
            >
              Stories <ArrowRight size={10} />
            </Link>
          </div>

          {/* Headline */}
          <h1
            className="font-display font-bold leading-[1.06] tracking-tight text-white"
            style={{ fontSize: "clamp(2.5rem, 5.5vw, 4rem)" }}
          >
            India&apos;s enterprise <br className="hidden sm:block" />
            <span
              style={{
                background: "linear-gradient(135deg, #FF5C00 0%, #7B2FFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block",
                minWidth: "6ch",
              }}
            >
              spend
              <span
                className="animate-pulse"
                style={{ WebkitTextFillColor: "#FF5C00", opacity: 0.8 }}
              >
                |
              </span>
            </span>
            <br />
            platform.
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed mx-auto">
            Expenses, procurement, accounts payable, travel, and payments —
            unified on one platform with policy controls, AI automation, and
            India-ready rails.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
            <Link
              href="/contact"
              className="btn-primary inline-flex items-center justify-center bg-dice-primary hover:bg-[var(--dice-primary-hover)] text-white font-semibold py-3 px-7 rounded-full transition-all duration-300 shadow-lg shadow-orange-500/40 text-[15px] gap-2"
            >
              Book a Demo <ArrowRight size={15} />
            </Link>
            <Link
              href="#platform"
              className="inline-flex items-center justify-center bg-white/10 border border-white/20 hover:border-dice-primary/40 hover:bg-white/15 text-white font-medium py-3 px-7 rounded-full transition-all duration-300 backdrop-blur-md text-[15px]"
            >
              See the platform
            </Link>
          </div>
        </div>
      </div>
    </DotGlobeHero>
  );
}
