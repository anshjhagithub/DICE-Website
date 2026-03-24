"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { StaggerInView } from "@/components/shared/StaggerInView";
import { TrendingUp, Users, Building, Clock } from "lucide-react";

const STATS = [
  { value: 1.5, prefix: "$", suffix: "B+", label: "Annual transactions", sub: "Processed on platform", icon: TrendingUp, color: "from-orange-400 to-red-500" },
  { value: 500, suffix: "K+", label: "Employees", sub: "On platform", icon: Users, color: "from-blue-400 to-purple-500" },
  { value: 150, suffix: "K+", label: "Vendors", sub: "On platform", icon: Building, color: "from-green-400 to-emerald-500" },
  { value: 75, suffix: "%", label: "Procurement cycle", sub: "Reduction", icon: Clock, color: "from-purple-400 to-pink-500" },
];

export function StatsSection() {
  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Trusted by India&apos;s
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-400"> leading enterprises</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Real numbers from production environments showing the impact we make every day.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <StaggerInView className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center group"
              >
                <div className="relative mb-6">
                  {/* Background chart */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={`w-20 h-20 rounded-full bg-gradient-to-r ${stat.color} opacity-20`}
                    />
                  </div>
                  
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>

                <div className="space-y-2">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                    className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white group-hover:text-dice-primary transition-colors duration-300"
                  >
                    <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} className="text-white group-hover:text-dice-primary" />
                  </motion.div>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
                    className="font-semibold text-white/90"
                  >
                    {stat.label}
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.8 }}
                    className="text-slate-400 text-sm"
                  >
                    {stat.sub}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </StaggerInView>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center text-slate-400 text-sm mt-16"
        >
          Numbers from our production environment, March 2025
        </motion.p>
      </div>
    </section>
  );
}
