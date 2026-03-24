"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CreditCard, ShoppingCart, FileText, Plane, TrendingUp } from "lucide-react";

const TABS = [
  { 
    id: "expense", 
    label: "Expense", 
    headline: "Frictionless Expenses", 
    desc: "Easy expense management with end-to-end visibility, faster approvals, and savings.", 
    features: ["Multi-layer approvals via Dice, email & WhatsApp", "GPS mileage & fuel reimbursement", "AI-powered OCR for receipts & fraud detection"], 
    href: "/products/expense",
    icon: CreditCard,
    color: "from-orange-400 to-red-500"
  },
  { 
    id: "procurement", 
    label: "Procurement", 
    headline: "Smart Procurement", 
    desc: "Complete P2P cycle automation with vendor portals and intelligent workflows.", 
    features: ["End-to-end purchase order management", "Vendor portal & e-negotiation", "3-way matching & GRN processing"], 
    href: "/products/procurement",
    icon: ShoppingCart,
    color: "from-blue-400 to-purple-500"
  },
  { 
    id: "payables", 
    label: "Payables", 
    headline: "Automated Payables", 
    desc: "Intelligent invoice processing and automated payment workflows with compliance.", 
    features: ["AI invoice extraction & validation", "Automated payment scheduling", "GST compliance & TDS automation"], 
    href: "/products/payables",
    icon: FileText,
    color: "from-green-400 to-emerald-500"
  },
  { 
    id: "travel", 
    label: "Travel", 
    headline: "Integrated Travel", 
    desc: "Policy-compliant bookings with integrated expense reconciliation and approvals.", 
    features: ["Flight & hotel booking integration", "Travel policy enforcement", "Real-time expense tracking"], 
    href: "/products/travel",
    icon: Plane,
    color: "from-purple-400 to-pink-500"
  }
];

export function LightProductTabs() {
  const [activeTab, setActiveTab] = useState("expense");

  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl animate-pulse" />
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
            Complete Spend Management
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            One unified platform handling every aspect of enterprise spend with intelligent automation.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map((tab, index) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-lg`
                    : "bg-white text-gray-700 border border-gray-300 hover:border-indigo-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {TABS.filter(tab => tab.id === activeTab).map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                {/* Left Content */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${tab.color} flex items-center justify-center`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900">{tab.headline}</h3>
                      <p className="text-lg text-gray-600 mt-2">{tab.desc}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {tab.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-2 h-2 rounded-full bg-indigo-500" />
                        <span className="text-gray-700">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
                  >
                    Explore {tab.label} <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Right Visual */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="relative h-[400px] bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
                    {/* Floating elements */}
                    <motion.div
                      animate={{ y: [0, -20, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-8 right-8 w-24 h-16 bg-white rounded-xl shadow-lg border border-gray-200 p-3"
                    >
                      <div className="w-full h-8 bg-gradient-to-r from-indigo-400 to-purple-400 rounded" />
                    </motion.div>

                    <motion.div
                      animate={{ y: [0, 15, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute bottom-8 left-8 w-32 h-20 bg-white rounded-xl shadow-lg border border-gray-200 p-3"
                    >
                      <div className="w-full h-10 bg-gradient-to-r from-green-400 to-emerald-400 rounded" />
                    </motion.div>

                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-24 bg-white rounded-xl shadow-lg border border-gray-200 p-4"
                    >
                      <div className="w-full h-12 bg-gradient-to-r from-orange-400 to-red-400 rounded" />
                    </motion.div>

                    {/* Central element */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${tab.color} flex items-center justify-center shadow-xl`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
