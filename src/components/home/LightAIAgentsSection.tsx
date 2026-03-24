"use client";

import { motion } from "framer-motion";
import { Brain, Zap, Shield, TrendingUp, Sparkles, Bot, Receipt, ShoppingCart, Plane } from "lucide-react";

const AI_AGENTS = [
  {
    icon: Receipt,
    name: "Expense AI",
    description: "Automated receipt scanning and fraud detection",
    accuracy: "99.2%",
    capabilities: ["OCR Processing", "Fraud Detection", "Policy Validation"],
    gradient: "from-orange-400 to-red-500",
    bgColor: "bg-orange-50"
  },
  {
    icon: ShoppingCart,
    name: "Procurement AI",
    description: "Intelligent purchase order automation",
    accuracy: "98.7%",
    capabilities: ["Supplier Matching", "Price Optimization", "Risk Assessment"],
    gradient: "from-blue-400 to-purple-500",
    bgColor: "bg-blue-50"
  },
  {
    icon: Brain,
    name: "AP AI",
    description: "Automated invoice processing and payments",
    accuracy: "99.5%",
    capabilities: ["Invoice Extraction", "Payment Scheduling", "GST Compliance"],
    gradient: "from-green-400 to-emerald-500",
    bgColor: "bg-green-50"
  },
  {
    icon: Plane,
    name: "Travel AI",
    description: "Smart travel booking and expense management",
    accuracy: "97.8%",
    capabilities: ["Policy Enforcement", "Vendor Negotiation", "Expense Tracking"],
    gradient: "from-purple-400 to-pink-500",
    bgColor: "bg-purple-50"
  }
];

export function LightAIAgentsSection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
        
        {/* Floating AI elements */}
        <motion.div
          animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0], 
            rotate: [0, 180, 360] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full flex items-center justify-center"
        >
          <Bot className="w-8 h-8 text-white" />
        </motion.div>
        
        <motion.div
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 60, 0], 
            rotate: [360, 180, 0] 
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute bottom-20 left-20 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center"
        >
          <Brain className="w-6 h-6 text-white" />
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
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full border border-indigo-200 mb-6"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-900">AI-First Platform</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            100+ AI Agents Working
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our intelligent agents handle everything from routine tasks to complex decision-making, 
            giving your team back valuable time while ensuring perfect accuracy.
          </p>
        </motion.div>

        {/* AI Agents Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AI_AGENTS.map((agent, index) => {
            const Icon = agent.icon;
            return (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`relative ${agent.bgColor} rounded-2xl border border-gray-200 p-6 hover:border-indigo-300 transition-all duration-300 shadow-lg hover:shadow-xl`}
              >
                {/* Accuracy badge */}
                <div className="absolute top-4 right-4 px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                  {agent.accuracy}
                </div>

                {/* Icon */}
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: index * 2 }}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-r ${agent.gradient} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">{agent.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{agent.description}</p>

                {/* Capabilities */}
                <div className="space-y-2">
                  {agent.capabilities.map((capability, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      <span className="text-gray-700 text-xs">{capability}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {[
            { value: "100+", label: "AI Agents", icon: Bot },
            { value: "99.5%", label: "Accuracy Rate", icon: TrendingUp },
            { value: "10x", label: "Faster Processing", icon: Zap }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
