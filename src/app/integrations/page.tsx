import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Integrations | Dice",
  description:
    "Dice integrates with SAP, Tally, Oracle, Zoho, Darwinbox, Keka, HDFC, ICICI, UPI, Razorpay, and 50+ tools. Connect your enterprise stack in hours.",
};

const INTEGRATION_CATEGORIES = [
  {
    name: "ERP Systems",
    icon: "🏢",
    color: "from-orange-50 to-orange-100/50",
    borderColor: "border-orange-200/60",
    items: [
      { name: "SAP", desc: "Bidirectional sync for POs, GRNs, and AP" },
      { name: "Oracle NetSuite", desc: "Real-time financial data exchange" },
      { name: "Microsoft Dynamics", desc: "Full P2P and expense integration" },
      { name: "Zoho ERP", desc: "Native connector with field mapping" },
    ],
  },
  {
    name: "Accounting",
    icon: "📊",
    color: "from-purple-50 to-purple-100/50",
    borderColor: "border-purple-200/60",
    items: [
      { name: "Tally Prime", desc: "Auto-journal entries and vouchers" },
      { name: "Zoho Books", desc: "Expense and invoice sync" },
      { name: "QuickBooks", desc: "Two-way accounting sync" },
      { name: "BUSY Accounting", desc: "SME-focused accounting bridge" },
    ],
  },
  {
    name: "HRMS",
    icon: "👥",
    color: "from-blue-50 to-blue-100/50",
    borderColor: "border-blue-200/60",
    items: [
      { name: "Darwinbox", desc: "Employee sync and hierarchy" },
      { name: "Keka", desc: "Payroll and reimbursement sync" },
      { name: "BambooHR", desc: "Employee onboarding and org structure" },
      { name: "Zoho People", desc: "Leave and expense workflow sync" },
    ],
  },
  {
    name: "Payments & Banking",
    icon: "🏦",
    color: "from-green-50 to-green-100/50",
    borderColor: "border-green-200/60",
    items: [
      { name: "UPI / NPCI", desc: "QR-based UPI imprest payments" },
      { name: "HDFC Bank", desc: "Direct bank API for settlements" },
      { name: "ICICI Bank", desc: "Corporate account integration" },
      { name: "Bharat Connect (BBPS)", desc: "Utility bill payments network" },
    ],
  },
  {
    name: "Travel",
    icon: "✈️",
    color: "from-sky-50 to-sky-100/50",
    borderColor: "border-sky-200/60",
    items: [
      { name: "Cleartrip", desc: "Flights, hotels, and trains" },
      { name: "MakeMyTrip B2B", desc: "Corporate travel inventory" },
      { name: "Goibibo Corporate", desc: "Managed travel bookings" },
      { name: "TravClan", desc: "International corporate travel" },
    ],
  },
  {
    name: "Payments Infra",
    icon: "⚡",
    color: "from-yellow-50 to-yellow-100/50",
    borderColor: "border-yellow-200/60",
    items: [
      { name: "Setu by Pine Labs", desc: "BBPS API and payment rails" },
      { name: "Razorpay", desc: "Payment gateway for vendor pay" },
      { name: "Cashfree", desc: "Bulk disbursements API" },
      { name: "PayU", desc: "Payment processing integration" },
    ],
  },
];

const API_FEATURES = [
  { icon: "🔗", title: "REST APIs", desc: "Well-documented RESTful APIs for all Dice modules. Webhook support for real-time events." },
  { icon: "⚡", title: "Real-time Sync", desc: "Bidirectional, real-time data sync with your ERP. No batch delays — every action is instant." },
  { icon: "🧩", title: "No-Code Studio", desc: "Build integrations visually with Dice's integration studio — no developers needed for standard connectors." },
  { icon: "🔐", title: "OAuth 2.0", desc: "Enterprise-grade OAuth 2.0 authentication with API key and HMAC webhook signing." },
];

export default function IntegrationsPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(0,200,150,0.08) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(123,47,255,0.07) 0%, transparent 60%)",
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#00C896] bg-[#00C896]/10 border border-[#00C896]/20 mb-6">
              Integrations
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              Your stack,{" "}
              <span style={{ background: "linear-gradient(135deg, #00C896, #7B2FFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                connected
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              Dice connects with your ERP, accounting, HRMS, and banking systems in hours — not months. One platform, your entire enterprise stack.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold shadow-lg hover:bg-[#FF7A30] transition-colors">
                Book integration demo
              </Link>
              <a href="#integrations" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-black/10 text-[#0A0A0F] font-semibold hover:border-[#FF5C00]/40 transition-colors">
                Browse integrations
              </a>
            </div>
          </AnimateInView>
        </div>
      </section>

      {/* API features */}
      <section className="py-12 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {API_FEATURES.map((f, i) => (
              <AnimateInView key={f.title} animation="fade-up" delay={i * 60}>
                <div className="p-5 rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <h3 className="font-bold text-[#0A0A0F] mb-1">{f.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{f.desc}</p>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations grid */}
      <section id="integrations" className="py-16 lg:py-24 bg-[#F5F5F7] border-y border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">50+ integrations, ready to connect</h2>
            <p className="mt-4 text-[#6B7280]">All major Indian and global enterprise tools supported.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTEGRATION_CATEGORIES.map((cat, ci) => (
              <AnimateInView key={cat.name} animation="fade-up" delay={ci * 60}>
                <div className={`rounded-2xl p-6 bg-gradient-to-br ${cat.color} border ${cat.borderColor} h-full`}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl">{cat.icon}</span>
                    <h3 className="font-bold text-[#0A0A0F] text-lg">{cat.name}</h3>
                  </div>
                  <div className="space-y-3">
                    {cat.items.map((item) => (
                      <div key={item.name} className="flex items-start gap-3 bg-white/70 rounded-xl p-3">
                        <span className="text-[#FF5C00] font-bold text-sm shrink-0 mt-0.5">●</span>
                        <div>
                          <div className="font-semibold text-[#0A0A0F] text-sm">{item.name}</div>
                          <div className="text-[#6B7280] text-xs mt-0.5">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
          <AnimateInView animation="fade-up" className="text-center mt-10">
            <p className="text-[#6B7280] text-sm">Don't see your tool? <Link href="/contact" className="text-[#FF5C00] font-semibold hover:underline">Talk to our integrations team →</Link></p>
          </AnimateInView>
        </div>
      </section>

      <SectionCTA
        title="Ready to connect your enterprise stack?"
        description="Get Dice integrated with your ERP and HRMS in hours — not months."
        primaryLabel="Book integration demo"
        secondaryLabel="View API docs"
        secondaryHref="/contact"
      />
    </main>
  );
}
