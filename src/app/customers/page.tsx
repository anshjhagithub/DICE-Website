import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Customers | Dice",
  description:
    "Case studies and success stories from Bata, Haldiram's, DTDC, Tiger Analytics, Chaitanya, NephroPlus, Bajaj Electricals, Cleartrip and more.",
};

const CASE_STUDIES = [
  {
    company: "DTDC",
    logo: "📦",
    industry: "Logistics",
    headline: "14-15K invoices/month. Audit time: 45 days → 1 day.",
    quote: "Dice streamlined our operations across 5 years. Customization, paperless processes, and instant approvals improved efficiency. Our every penny spent is recorded on Dice.",
    name: "Nandish",
    title: "Finance Head",
    stats: [
      { value: "15K+", label: "invoices/month" },
      { value: "44 days", label: "saved in audits" },
      { value: "100%", label: "digital" },
    ],
    modules: ["Accounts Payable", "Expense", "Procurement"],
    slug: "dtdc",
  },
  {
    company: "Tiger Analytics",
    logo: "🐯",
    industry: "Analytics",
    headline: "P2P vendor management with 100% accounting accuracy.",
    quote: "Automated ERP entries with OCR validation have eliminated manual work and prevented duplicate invoices. Controlling duplicate contracts ensures 100% accounting accuracy.",
    name: "Venugopal Kode",
    title: "Finance Director",
    stats: [
      { value: "100%", label: "accounting accuracy" },
      { value: "0", label: "duplicate invoices" },
      { value: "60%", label: "less manual work" },
    ],
    modules: ["Procurement", "Accounts Payable"],
    slug: "tiger-analytics",
  },
  {
    company: "Chaitanya India",
    logo: "🏦",
    industry: "NBFC / Microfinance",
    headline: "Policy-compliant expense management across a large workforce.",
    quote: "Dice automated our manual expense reporting & reimbursements, eliminating paperwork. The platform ensures policy compliance, identifies duplicate bills, and verifies fuel costs with GPS tracking — all in one place.",
    name: "Maharshi Rituraj",
    title: "CFO",
    stats: [
      { value: "GPS", label: "mileage verified" },
      { value: "Zero", label: "duplicate claims" },
      { value: "100%", label: "policy compliance" },
    ],
    modules: ["Expense", "Imprest Payments"],
    slug: "chaitanya",
  },
  {
    company: "Haldiram's",
    logo: "🍫",
    industry: "FMCG",
    headline: "Utility and imprest settlements across India.",
    quote: "Managing petty cash and utility bills across our pan-India operations was a nightmare before Dice. Now every advance is tracked digitally from request to reconciliation.",
    name: "Finance Team",
    title: "Haldiram's Snacks Pvt. Ltd.",
    stats: [
      { value: "Pan-India", label: "coverage" },
      { value: "₹0", label: "cash handling" },
      { value: "Real-time", label: "tracking" },
    ],
    modules: ["Bill Payments", "Imprest Payments"],
    slug: "haldirams",
  },
  {
    company: "NephroPlus",
    logo: "🏥",
    industry: "Healthcare",
    headline: "Imprest settlements at scale across dialysis centres.",
    quote: "With 350+ dialysis centres, tracking petty cash was impossible. Dice's UPI-based imprest completely replaced our physical cash system with digital, auditable advances.",
    name: "Finance Operations",
    title: "NephroPlus",
    stats: [
      { value: "350+", label: "centres covered" },
      { value: "Digital", label: "replaces cash" },
      { value: "Instant", label: "advance loading" },
    ],
    modules: ["Imprest Payments", "Expense"],
    slug: "nephroplus",
  },
  {
    company: "Bajaj Electricals",
    logo: "⚡",
    industry: "Manufacturing",
    headline: "Streamlined procurement journey from request to payment.",
    quote: "Dice gave us complete visibility across our procurement cycle — from vendor onboarding to PO approval to invoice matching. Our procurement team now operates with full confidence.",
    name: "Procurement Head",
    title: "Bajaj Electricals Ltd.",
    stats: [
      { value: "70%", label: "faster PO cycle" },
      { value: "3-way", label: "matching automated" },
      { value: "1 platform", label: "for all vendors" },
    ],
    modules: ["Procurement", "Accounts Payable"],
    slug: "bajaj-electricals",
  },
];

const ALL_CUSTOMERS = [
  "Bata", "Haldiram's", "Bajaj Electricals", "NephroPlus", "DTDC",
  "IDFC First Bank", "Chaitanya India", "Cleartrip", "Tiger Analytics",
  "Piramal Group", "Carlsberg India", "Nykaa", "Muthoot Finance", "Teamwork",
];

export default function CustomersPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(255,92,0,0.09) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(0,200,150,0.07) 0%, transparent 60%)",
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#FF5C00] bg-[#FF5C00]/10 border border-[#FF5C00]/20 mb-6">
              Customer Stories
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              Real results from{" "}
              <span style={{ background: "linear-gradient(135deg, #FF5C00, #00C896)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                real enterprises
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              From FMCG giants to healthcare networks, India's leading enterprises trust Dice to manage every rupee.
            </p>
          </AnimateInView>

          {/* Logos marquee */}
          <div className="mt-12 relative overflow-hidden">
            <div className="flex animate-marquee gap-10 whitespace-nowrap w-max">
              {[...ALL_CUSTOMERS, ...ALL_CUSTOMERS].map((name, i) => (
                <span key={i} className="text-[#0A0A0F]/30 font-display font-semibold text-base hover:text-[#0A0A0F]/60 transition-colors cursor-default">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case study cards */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">Featured stories</h2>
            <p className="mt-4 text-[#6B7280]">Numbers that speak for themselves.</p>
          </AnimateInView>
          <div className="grid lg:grid-cols-2 gap-8">
            {CASE_STUDIES.map((c, i) => (
              <AnimateInView key={c.company} animation="fade-up" delay={i * 60}>
                <div className="rounded-2xl border border-black/[0.08] bg-white hover:shadow-xl hover:border-[#FF5C00]/20 transition-all overflow-hidden h-full flex flex-col">
                  {/* Card header */}
                  <div className="p-6 border-b border-black/[0.06]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{c.logo}</span>
                        <div>
                          <h3 className="font-display font-bold text-[#0A0A0F] text-xl">{c.company}</h3>
                          <span className="text-xs text-[#6B7280] font-medium">{c.industry}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 justify-end">
                        {c.modules.map((m) => (
                          <span key={m} className="px-2 py-1 rounded-full text-xs font-medium bg-[#FF5C00]/10 text-[#FF5C00]">{m}</span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 font-semibold text-[#0A0A0F] text-sm leading-snug">{c.headline}</p>
                  </div>
                  {/* Stats */}
                  <div className="grid grid-cols-3 divide-x divide-black/[0.06] border-b border-black/[0.06]">
                    {c.stats.map((s) => (
                      <div key={s.label} className="p-4 text-center">
                        <div className="font-display font-bold text-[#FF5C00] text-lg">{s.value}</div>
                        <div className="text-[#6B7280] text-xs mt-0.5">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  {/* Quote */}
                  <div className="p-6 flex-1 flex flex-col">
                    <blockquote className="text-[#374151] text-sm leading-relaxed flex-1 italic">
                      &ldquo;{c.quote}&rdquo;
                    </blockquote>
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-[#0A0A0F] text-sm">{c.name}</div>
                        <div className="text-[#6B7280] text-xs">{c.title}</div>
                      </div>
                      <Link href={`/customers/${c.slug}`} className="text-[#FF5C00] font-semibold text-sm hover:underline">
                        Read story →
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      <SectionCTA
        title="Join 500K+ employees on India's spend platform"
        description="See why India's leading enterprises chose Dice to manage every rupee."
        primaryLabel="Book a Demo"
        secondaryLabel="Talk to Sales"
      />
    </main>
  );
}
