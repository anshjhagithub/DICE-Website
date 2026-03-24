"use client";

import { motion, useInView } from "framer-motion";
import { TrendingUp, Users, Zap, Shield, ArrowRight } from "lucide-react";
import { useRef } from "react";

const stats = [
  {
    value: "500K+",
    label: "Employees Managed",
    description: "Across 150+ enterprises",
    icon: Users,
    color: "from-blue-500 to-cyan-500"
  },
  {
    value: "150K+",
    label: "Vendor Network",
    description: "Automated onboarding",
    icon: TrendingUp,
    color: "from-purple-500 to-pink-500"
  },
  {
    value: "$1.5B+",
    label: "Annual Processed",
    description: "With 99.9% accuracy",
    icon: ArrowRight,
    color: "from-green-500 to-emerald-500"
  },
  {
    value: "99.9%",
    label: "Accuracy Rate",
    description: "AI-powered verification",
    icon: Shield,
    color: "from-orange-500 to-red-500"
  },
  {
    value: "60%",
    label: "Time Saved",
    description: "Automated workflows",
    icon: Zap,
    color: "from-indigo-500 to-purple-500"
  }
];

export function EnhancedStatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
      animate={{ 
        opacity: isInView ? 1 : 0, 
        scale: isInView ? 1 : 1, 
        rotateY: isInView ? 0 : 90 
      }}
      transition={{ 
        duration: 0.6, 
        delay: 0.3 + index * 0.1 
      }}
      className="relative group"
    >
      <motion.div
        animate={{
          rotateZ: [0, 5, -5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0"
      >
        <div className={`bg-white/80 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl p-8 transform-gpu transition-all duration-300 group-hover:bg-white/90 group-hover:scale-105`}>
          <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}>
            <motion.div
              animate={{
                rotateY: [0, 10, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-white"
            >
              <stat.icon className="w-8 h-8" />
            </motion.div>
          </div>

          <motion.div
            initial={{ rotateY: 0 }}
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
            className="transform-gpu transform-style-preserve-3d"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-4xl font-bold text-gray-900 mb-2"
              >
                {stat.value}
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-gray-600 text-sm"
              >
                {stat.label}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-gray-500 text-xs mt-1"
              >
                {stat.description}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <section 
      ref={ref}
      className="relative py-20 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isInView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Trusted by India's
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Leading Enterprises
            </span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        <motion.div
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 20, -20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-10 left-10 w-20 h-20 opacity-20"
        >
          <div className="w-full h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl backdrop-blur-md border border-white/10 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="bg-white/30 rounded-xl p-3"
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          animate={{
            rotateY: [0, 360],
            rotateX: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
            delay: 5,
          }}
          className="absolute bottom-20 right-10 w-16 h-16 opacity-20"
        >
          <div className="w-full h-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl backdrop-blur-md border border-white/10 flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="bg-white/30 rounded-xl p-3"
            >
              <TrendingUp className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}