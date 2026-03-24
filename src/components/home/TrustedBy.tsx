"use client";

import { motion } from "framer-motion";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { Building2, Briefcase, CreditCard, Globe, Zap, Shield } from "lucide-react";

const LOGOS = [
  { name: "Bata", icon: Building2, color: "from-blue-400 to-blue-600" },
  { name: "Haldiram's", icon: Briefcase, color: "from-orange-400 to-orange-600" },
  { name: "Bajaj Electricals", icon: Zap, color: "from-red-400 to-red-600" },
  { name: "NephroPlus", icon: Shield, color: "from-green-400 to-green-600" },
  { name: "DTDC", icon: Globe, color: "from-purple-400 to-purple-600" },
  { name: "IDFC First Bank", icon: CreditCard, color: "from-indigo-400 to-indigo-600" },
  { name: "Chaitanya India", icon: Building2, color: "from-teal-400 to-teal-600" },
  { name: "Cleartrip", icon: Globe, color: "from-cyan-400 to-cyan-600" },
  { name: "Tiger Analytics", icon: Briefcase, color: "from-pink-400 to-pink-600" },
  { name: "Piramal Group", icon: Shield, color: "from-yellow-400 to-yellow-600" },
  { name: "Carlsberg India", icon: Zap, color: "from-amber-400 to-amber-600" },
  { name: "Nykaa", icon: Building2, color: "from-rose-400 to-rose-600" },
  { name: "Muthoot Finance", icon: CreditCard, color: "from-emerald-400 to-emerald-600" },
  { name: "Teamwork", icon: Briefcase, color: "from-violet-400 to-violet-600" },
];

export function TrustedBy() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <section className="relative py-16 lg:py-20 overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateInView animation="fade-in">
          <p className="text-center text-slate-400 text-sm font-bold uppercase tracking-[0.18em] mb-12">
            Trusted by India&apos;s leading enterprises
          </p>
        </AnimateInView>

        {/* Row 1 — scrolls left */}
        <div className="overflow-hidden whitespace-nowrap">
          <motion.div
            animate={{ x: [0, -50] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="inline-flex gap-8"
          >
            {doubled.map((logo, i) => {
              const Icon = logo.icon;
              return (
                <motion.div
                  key={`r1-${logo.name}-${i}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex items-center gap-3 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 px-6 py-4 hover:border-slate-600 transition-all duration-300 shrink-0"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${logo.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    {logo.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
