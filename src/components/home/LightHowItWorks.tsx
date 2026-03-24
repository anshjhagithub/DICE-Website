"use client";

import { motion } from "framer-motion";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { StaggerInView } from "@/components/shared/StaggerInView";
import { Link, Settings, Shield, Play } from "lucide-react";

const STEPS = [
  { step: "1", title: "Connect", desc: "Integrate with your ERP, HRMS, and banking in hours.", icon: Link, color: "from-blue-400 to-purple-500" },
  { step: "2", title: "Configure", desc: "Set no-code policies, approval chains, and budgets.", icon: Settings, color: "from-purple-400 to-pink-500" },
  { step: "3", title: "Control", desc: "Every rupee tracked in real time, compliance automated.", icon: Shield, color: "from-pink-400 to-orange-500" },
];

export function LightHowItWorks() {
  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateInView animation="fade-up" className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How it works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Three steps to full spend control.
          </p>
        </AnimateInView>

        {/* Steps */}
        <StaggerInView className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative text-center group"
              >
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-gray-300 to-gray-400" />
                )}
                
                <div className="relative mb-8">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${s.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </motion.div>
                  
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center border-2 border-gray-300 shadow-md">
                    <span className="text-gray-900 font-bold text-sm">{s.step}</span>
                  </div>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </StaggerInView>

        {/* Video Section */}
        <AnimateInView animation="fade-up" delay={200} className="mt-20">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative bg-white rounded-3xl border border-gray-200 overflow-hidden aspect-video flex items-center justify-center group cursor-pointer shadow-xl"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50" />
            
            {/* Play button */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Play className="w-8 h-8 text-white ml-1" />
            </motion.div>
            
            {/* Text overlay */}
            <div className="absolute bottom-8 left-8 right-8 text-center">
              <h3 className="text-gray-900 text-xl font-semibold mb-2">
                See Dice in action
              </h3>
              <p className="text-gray-600">
                60-second platform overview
              </p>
            </div>
            
            {/* Hover effect */}
            <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        </AnimateInView>
      </div>
    </section>
  );
}
