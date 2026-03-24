"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Brain, Zap, Shield, TrendingUp, Receipt, ShoppingCart } from "lucide-react";

const PANELS = [
  {
    id: 1,
    title: "Expenses → Automated",
    subtitle: "AI-powered receipt scanning",
    description: "Transform expense management with intelligent OCR and automated approvals",
    icon: Receipt,
    gradient: "from-orange-400 to-red-500",
    borderColor: "border-orange-300",
    bgColor: "bg-orange-50",
    features: ["GPS mileage tracking", "AI fraud detection", "Multi-channel approvals"]
  },
  {
    id: 2,
    title: "Procurement → Controlled",
    subtitle: "End-to-end P2P automation",
    description: "Unified procurement cycles from request to payment with full compliance",
    icon: ShoppingCart,
    gradient: "from-blue-400 to-purple-500",
    borderColor: "border-blue-300",
    bgColor: "bg-blue-50",
    features: ["Vendor portals", "E-negotiation", "3-way matching"]
  },
  {
    id: 3,
    title: "Payments → Instant",
    subtitle: "Automated bill payments",
    description: "One-stop solution for recurring bills, utilities, and vendor payments",
    icon: Zap,
    gradient: "from-green-400 to-emerald-500",
    borderColor: "border-green-300",
    bgColor: "bg-green-50",
    features: ["Auto-fetch bills", "Bharat Connect", "Compliance controls"]
  },
  {
    id: 4,
    title: "AI → Autonomous",
    subtitle: "100+ AI agents working",
    description: "Intelligent agents handling everything from expenses to compliance",
    icon: Brain,
    gradient: "from-purple-400 to-pink-500",
    borderColor: "border-purple-300",
    bgColor: "bg-purple-50",
    features: ["Expense AI", "Procurement AI", "AP AI", "Travel AI"]
  }
];

function Panel({ panel, index }: { panel: typeof PANELS[0]; index: number }) {
  const Icon = panel.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative h-full flex items-center justify-center p-8"
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`relative max-w-md w-full rounded-3xl border ${panel.borderColor} ${panel.bgColor} backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300`}
      >
        {/* Floating UI elements */}
        <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-white shadow-lg border border-gray-200 flex items-center justify-center">
          <Icon className="w-8 h-8 text-white" />
        </div>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              {panel.title}
            </h3>
            <p className="text-gray-700 font-medium">{panel.subtitle}</p>
          </div>
          
          <p className="text-gray-600 leading-relaxed">
            {panel.description}
          </p>
          
          <div className="space-y-3">
            {panel.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-gray-700 text-sm">{feature}</span>
              </div>
            ))}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
          >
            Learn more <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function LightHorizontalShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -100 * (PANELS.length - 1)]);
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]));
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]));

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Sticky container */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ x, scale, opacity }}
          className="flex h-[600px] w-[max-content] gap-8 px-8"
        >
          {PANELS.map((panel, index) => (
            <div key={panel.id} className="w-[400px] h-full flex-shrink-0">
              <Panel panel={panel} index={index} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 text-sm font-medium"
      >
        Scroll to explore →
      </motion.div>
    </section>
  );
}
