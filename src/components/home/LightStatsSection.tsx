"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Users, CreditCard, Shield, Zap, Award } from "lucide-react";

const STATS = [
  { value: "500K+", label: "Employees", icon: Users, color: "from-blue-400 to-indigo-500" },
  { value: "150K+", label: "Vendors", icon: CreditCard, color: "from-green-400 to-emerald-500" },
  { value: "10M+", label: "Transactions", icon: TrendingUp, color: "from-purple-400 to-pink-500" },
  { value: "99.9%", label: "Uptime", icon: Shield, color: "from-orange-400 to-red-500" },
  { value: "30%", label: "Cost Savings", icon: Zap, color: "from-cyan-400 to-blue-500" },
  { value: "24/7", label: "Support", icon: Award, color: "from-indigo-400 to-purple-500" }
];

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className="text-3xl sm:text-4xl font-bold text-gray-900"
    >
      {value}
    </motion.div>
  );
}

export function LightStatsSection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
        
        {/* Animated chart lines */}
        <motion.div
          animate={{ pathLength: [0, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path
              d="M 20 180 Q 50 100 100 120 T 180 40"
              stroke="rgba(99, 102, 241, 0.2)"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 20 160 Q 60 80 100 100 T 180 60"
              stroke="rgba(168, 85, 247, 0.2)"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </motion.div>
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
            Trusted by Leading Enterprises
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of businesses that have transformed their financial operations with Dice.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center group"
              >
                <div className="relative mb-4">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: index * 3 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-shadow`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  {/* Hover glow */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity`} />
                </div>

                <AnimatedCounter value={stat.value} />
                <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 border-2 border-white"
                  style={{ opacity: 1 - (i * 0.2) }}
                />
              ))}
            </div>
            <span className="text-gray-700 font-medium">
              Join 500K+ users already saving time and money
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
