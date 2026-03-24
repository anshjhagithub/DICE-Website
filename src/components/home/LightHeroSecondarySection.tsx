"use client";

import { motion } from "framer-motion";
import { ArrowRight, CreditCard, FileText, Plane, ShoppingCart, TrendingUp, Shield } from "lucide-react";

const CAPABILITIES = [
  {
    icon: CreditCard,
    title: "Expense Management",
    description: "AI-powered receipts, fraud detection, and multi-channel approvals",
    color: "from-orange-400 to-red-500"
  },
  {
    icon: ShoppingCart,
    title: "Procurement Automation", 
    description: "End-to-end P2P cycles with vendor portals and e-negotiation",
    color: "from-blue-400 to-purple-500"
  },
  {
    icon: FileText,
    title: "Accounts Payable",
    description: "Intelligent invoice processing and automated payment workflows",
    color: "from-green-400 to-emerald-500"
  },
  {
    icon: Plane,
    title: "Travel Management",
    description: "Policy-compliant bookings with integrated expense reconciliation",
    color: "from-purple-400 to-pink-500"
  },
  {
    icon: TrendingUp,
    title: "Payment Processing",
    description: "Automated bill payments and vendor management with compliance",
    color: "from-cyan-400 to-blue-500"
  },
  {
    icon: Shield,
    title: "Compliance & Security",
    description: "Enterprise-grade security with role-based access controls",
    color: "from-indigo-400 to-purple-500"
  }
];

export function LightHeroSecondarySection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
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
            Everything your finance team needs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            One unified platform that handles every aspect of enterprise spend management 
            with intelligent automation and complete visibility.
          </p>
        </motion.div>

        {/* Scrolling Cards */}
        <div className="relative">
          {/* First Row */}
          <div className="flex gap-6 overflow-hidden">
            <motion.div
              animate={{ x: [0, -100] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-6"
            >
              {[...CAPABILITIES, ...CAPABILITIES].map((capability, index) => (
                <motion.div
                  key={`first-${index}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl border border-gray-200 p-6 hover:border-indigo-300 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${capability.color} flex items-center justify-center flex-shrink-0`}>
                      <capability.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {capability.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {capability.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Second Row (reverse direction) */}
          <div className="flex gap-6 overflow-hidden mt-6">
            <motion.div
              animate={{ x: [-100, 0] }}
              transition={{ 
                duration: 25, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-6"
            >
              {[...CAPABILITIES.slice().reverse(), ...CAPABILITIES.slice().reverse()].map((capability, index) => (
                <motion.div
                  key={`second-${index}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0 w-80 bg-gray-50 rounded-2xl border border-gray-100 p-6 hover:border-indigo-200 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${capability.color} flex items-center justify-center flex-shrink-0`}>
                      <capability.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {capability.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {capability.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
          >
            Explore all capabilities <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
