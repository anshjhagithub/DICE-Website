"use client";

import { motion } from "framer-motion";
import { Brain, Zap, Shield, TrendingUp, Sparkles, Bot, Receipt, ShoppingCart, Plane } from "lucide-react";

const AGENTS = [
  {
    id: 1,
    name: "Expense AI",
    description: "Automates receipt scanning, fraud detection, and policy compliance",
    capabilities: ["OCR Processing", "Fraud Detection", "Policy Enforcement", "Approvals"],
    icon: Receipt,
    gradient: "from-orange-400 to-red-500",
    status: "Active",
    accuracy: "99.2%"
  },
  {
    id: 2,
    name: "Procurement AI", 
    description: "Optimizes vendor selection, negotiations, and contract management",
    capabilities: ["Vendor Analysis", "Price Optimization", "Contract Review", "Risk Assessment"],
    icon: ShoppingCart,
    gradient: "from-blue-400 to-purple-500",
    status: "Active",
    accuracy: "97.8%"
  },
  {
    id: 3,
    name: "AP AI",
    description: "Handles invoice processing, payments, and cash flow management",
    capabilities: ["Invoice Capture", "Payment Scheduling", "Cash Flow Forecast", "Compliance"],
    icon: TrendingUp,
    gradient: "from-green-400 to-emerald-500",
    status: "Active",
    accuracy: "98.5%"
  },
  {
    id: 4,
    name: "Travel AI",
    description: "Manages bookings, policy compliance, and expense reconciliation",
    capabilities: ["Policy Compliance", "Booking Optimization", "Expense Sync", "Travel Analytics"],
    icon: Plane,
    gradient: "from-purple-400 to-pink-500",
    status: "Active",
    accuracy: "96.9%"
  }
];

function AgentCard({ agent, index }: { agent: typeof AGENTS[0]; index: number }) {
  const Icon = agent.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.02, 
        y: -5,
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
      }}
      className="relative group"
    >
      <div className="relative bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 p-6 hover:border-slate-700 transition-all duration-300">
        {/* Glow effect on hover */}
        <div className={`absolute inset-0 bg-gradient-to-r ${agent.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${agent.gradient} flex items-center justify-center`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{agent.name}</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-green-400 text-sm">{agent.status}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{agent.accuracy}</div>
            <div className="text-slate-400 text-xs">accuracy</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-300 mb-4 leading-relaxed">
          {agent.description}
        </p>

        {/* Capabilities */}
        <div className="grid grid-cols-2 gap-2">
          {agent.capabilities.map((capability, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-slate-500" />
              <span className="text-slate-400 text-sm">{capability}</span>
            </div>
          ))}
        </div>

        {/* Floating indicator */}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
          <Bot className="w-3 h-3 text-white" />
        </div>
      </div>
    </motion.div>
  );
}

export function AIAgentsSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <Brain className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 font-medium">AI-Powered Platform</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            A platform powered by
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> 100+ AI agents</span>
          </h2>
          
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Our autonomous AI agents handle everything from expense management to procurement, 
            working 24/7 to ensure your finance operations run flawlessly.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {[
            { value: "100+", label: "AI Agents" },
            { value: "99.2%", label: "Accuracy" },
            { value: "24/7", label: "Available" },
            { value: "10M+", label: "Transactions" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700 p-6 text-center"
            >
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Agent Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGENTS.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
