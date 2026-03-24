"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { StaggerInView } from "@/components/shared/StaggerInView";
import { Zap, Globe, CreditCard, Users, Database, Cloud } from "lucide-react";

const INTEGRATIONS = [
  { name: "SAP", cat: "ERP", icon: Database, color: "from-blue-400 to-blue-600" },
  { name: "Tally", cat: "ERP", icon: Database, color: "from-green-400 to-green-600" },
  { name: "Oracle", cat: "ERP", icon: Database, color: "from-red-400 to-red-600" },
  { name: "Zoho Books", cat: "Accounting", icon: CreditCard, color: "from-purple-400 to-purple-600" },
  { name: "QuickBooks", cat: "Accounting", icon: CreditCard, color: "from-indigo-400 to-indigo-600" },
  { name: "Keka", cat: "HRMS", icon: Users, color: "from-orange-400 to-orange-600" },
  { name: "Darwinbox", cat: "HRMS", icon: Users, color: "from-pink-400 to-pink-600" },
  { name: "BambooHR", cat: "HRMS", icon: Users, color: "from-teal-400 to-teal-600" },
  { name: "HDFC", cat: "Payments", icon: CreditCard, color: "from-blue-500 to-blue-700" },
  { name: "ICICI", cat: "Payments", icon: CreditCard, color: "from-orange-500 to-orange-700" },
  { name: "UPI", cat: "Payments", icon: Zap, color: "from-green-500 to-green-700" },
  { name: "Razorpay", cat: "Payments", icon: CreditCard, color: "from-blue-600 to-blue-800" },
];

export function LightIntegrationsGrid() {
  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateInView animation="fade-up" className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Connects to your stack
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            ERP, accounting, HRMS, and payments — one platform with 50+ integrations.
          </p>
        </AnimateInView>

        {/* Scrolling Marquee */}
        <div className="relative overflow-hidden mb-12">
          <motion.div
            animate={{ x: [0, -50] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-6"
          >
            {[...INTEGRATIONS, ...INTEGRATIONS].map((integration, index) => {
              const Icon = integration.icon;
              return (
                <motion.div
                  key={`marquee-${index}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0 w-32 h-24 bg-white rounded-2xl border border-gray-200 p-4 flex flex-col items-center justify-center gap-2 hover:border-indigo-300 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${integration.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900 text-sm">{integration.name}</div>
                    <div className="text-gray-500 text-xs">{integration.cat}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Static Grid */}
        <StaggerInView className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {INTEGRATIONS.map((integration, index) => {
            const Icon = integration.icon;
            return (
              <motion.div
                key={integration.name}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative"
              >
                <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col items-center justify-center gap-3 hover:border-indigo-300 transition-all duration-300 shadow-lg hover:shadow-xl">
                  {/* Glow effect on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${integration.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                  
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${integration.color} flex items-center justify-center relative z-10`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="text-center relative z-10">
                    <div className="font-semibold text-gray-900">{integration.name}</div>
                    <div className="text-gray-500 text-sm">{integration.cat}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </StaggerInView>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <Link 
            href="/integrations" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
          >
            See all 50+ integrations →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
