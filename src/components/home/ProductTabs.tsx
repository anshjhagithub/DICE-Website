"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AnimateInView } from "@/components/shared/AnimateInView";
import RadialOrbitalTimeline, {
  type TimelineItem,
} from "@/components/ui/radial-orbital-timeline";
import {
  CreditCard,
  FileText,
  Plane,
  Receipt,
  ShoppingCart,
  TrendingUp,
  Zap,
  Shield,
} from "lucide-react";

const TABS = [
  { id: "expense", label: "Expense", headline: "Frictionless Expenses", desc: "Easy expense management with end-to-end visibility, faster approvals, and savings.", features: ["Multi-layer approvals via Dice, email & WhatsApp", "GPS mileage & fuel reimbursement", "AI-powered OCR for receipts & fraud detection"], href: "/products/expense" },
  { id: "procurement", label: "Procurement", headline: "Unified Procurement Cycles", desc: "P2P automation for direct, indirect, and maverick spend.", features: ["Request-to-order with vendor portals", "E-negotiation & reverse auctions", "3-way / 4-way match & contract lifecycle"], href: "/products/procurement" },
  { id: "ap", label: "Accounts Payable", headline: "Seamless Finance", desc: "Intelligent invoicing and on-time payments.", features: ["OCR invoice capture to line-item level", "Credit notes, advances, budgets & provisions", "Maker-checker & compliance controls"], href: "/products/accounts-payable" },
  { id: "travel", label: "Travel", headline: "First Class Travel Experience", desc: "Book business trips and reconcile in one place.", features: ["Flights, hotels, buses — policy-compliant", "Self-booking or travel desk & corporate wallets", "Market journey plans for field sales"], href: "/products/travel" },
  { id: "payments", label: "Payments", headline: "One-Stop Billing & Vendor Pay", desc: "Auto-fetch and auto-pay utility bills and subscriptions.", features: ["Recurring bills & subscriptions automated", "Bharat Connect & Setu integration", "Contract lifecycle & payout compliance"], href: "/products/payments" },
];

const ORBIT_ITEMS: TimelineItem[] = [
  {
    id: 1,
    title: "Expense",
    date: "Live",
    category: "Expense",
    content:
      "Frictionless approvals, GPS mileage, and AI OCR—end-to-end visibility for every rupee.",
    icon: Receipt,
    relatedIds: [3, 5, 4],
    status: "completed",
    energy: 92,
    href: "/products/expense",
    ctaLabel: "Explore Expense",
  },
  {
    id: 2,
    title: "Procurement",
    date: "Live",
    category: "Procurement",
    content:
      "Unified P2P cycles with vendor portals, e-negotiation, and compliant matching workflows.",
    icon: ShoppingCart,
    relatedIds: [3, 5],
    status: "completed",
    energy: 88,
    href: "/products/procurement",
    ctaLabel: "Explore Procurement",
  },
  {
    id: 3,
    title: "Accounts Payable",
    date: "Live",
    category: "Accounts Payable",
    content:
      "OCR invoicing to line-item detail with maker-checker controls and audit-ready trails.",
    icon: FileText,
    relatedIds: [1, 2, 5],
    status: "completed",
    energy: 90,
    href: "/products/accounts-payable",
    ctaLabel: "Explore Accounts Payable",
  },
  {
    id: 4,
    title: "Travel",
    date: "Live",
    category: "Travel",
    content:
      "Policy-compliant bookings and one-click reconciliation—built for business travel in India.",
    icon: Plane,
    relatedIds: [1, 3],
    status: "completed",
    energy: 84,
    href: "/products/travel",
    ctaLabel: "Explore Travel",
  },
  {
    id: 5,
    title: "Payments",
    date: "Live",
    category: "Payments",
    content:
      "Auto-fetch and auto-pay utilities and subscriptions with compliant payout workflows.",
    icon: CreditCard,
    relatedIds: [3, 2, 1],
    status: "completed",
    energy: 86,
    href: "/products/payments",
    ctaLabel: "Explore Payments",
  },
];

export function ProductTabs() {
  const [active, setActive] = useState(TABS[0]);

  return (
    <section id="platform" className="relative py-20 lg:py-28 bg-section-dark border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateInView animation="fade-up" className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">One platform. Every rupee.</h2>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">Expense, procurement, AP, travel, and payments — unified for Indian enterprises.</p>
        </AnimateInView>
        <AnimateInView animation="fade-in" delay={100} className="flex flex-wrap gap-2 justify-center mb-10">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab)}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                active.id === tab.id
                  ? "bg-dice-primary text-white shadow-lg scale-105 shadow-[0_8px_24px_rgba(255,92,0,0.28)]"
                  : "bg-white/10 text-white/70 hover:text-white hover:bg-white/15 border border-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </AnimateInView>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <AnimateInView key={active.id} animation="fade-left" className="space-y-6">
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-white">{active.headline}</h3>
            <p className="text-white/70">{active.desc}</p>
            <ul className="space-y-3">
              {active.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="text-dice-primary mt-0.5">✓</span>
                  <span className="text-white">{f}</span>
                </li>
              ))}
            </ul>
            <Link href={active.href} className="inline-flex items-center gap-2 text-dice-primary font-semibold hover:underline">Learn more →</Link>
          </AnimateInView>
          <motion.div 
            key={active.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl overflow-hidden hover-lift"
          >
            <div
              className="relative flex items-center justify-center"
              style={{ background: "#0d0d12", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "1rem" }}
            >
              {/* Animated floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 w-16 h-20 bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-md rounded-lg border border-orange-500/30 p-3"
              >
                <Receipt className="w-6 h-6 text-orange-400 mb-2" />
                <div className="text-xs text-white/80">
                  <div className="font-semibold">₹2,450</div>
                  <div className="text-white/60">Expense</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-12 right-12 w-16 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-lg border border-blue-500/30 p-3"
              >
                <FileText className="w-6 h-6 text-blue-400 mb-2" />
                <div className="text-xs text-white/80">
                  <div className="font-semibold">3 New</div>
                  <div className="text-white/60">Invoices</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-8 left-16 w-16 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md rounded-lg border border-green-500/30 p-3"
              >
                <TrendingUp className="w-6 h-6 text-green-400 mb-2" />
                <div className="text-xs text-white/80">
                  <div className="font-semibold">+18%</div>
                  <div className="text-white/60">Savings</div>
                </div>
              </motion.div>

              {/* subtle grid */}
              <div
                className="absolute inset-0 opacity-[0.035] pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              {/* glow */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(255,92,0,0.09) 0%, transparent 70%)" }} />
              <RadialOrbitalTimeline
                timelineData={ORBIT_ITEMS}
                centerLabel="DICE"
                centerSubLabel="Platform"
                className="h-[420px] sm:h-[520px] lg:h-[560px]"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
