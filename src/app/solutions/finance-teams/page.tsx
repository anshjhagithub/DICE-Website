import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";

export const metadata: Metadata = {
  title: "Dice for Finance Teams | Automate AP, Expense & Payments",
  description:
    "Dice gives finance teams complete spend visibility, AI-powered automation, maker-checker controls, and real-time reporting — all in one platform.",
};

const STATS = [
  { value: "45 days → 1 day", label: "audit cycle reduction" },
  { value: "100%", label: "policy compliance automation" },
  { value: "60%", label: "reduction in manual work" },
  { value: "Real-time", label: "spend visibility" },
];

const PAIN_POINTS = [
  { before: "Manual invoice processing with spreadsheets", after: "AI OCR auto-extracts every line item from email or upload" },
  { before: "45-day audit cycles with paper trails", after: "1-day audits with digital, immutable audit trail in Dice" },
  { before: "Cash advances with no tracking", after: "UPI-based digital advances with real-time tracking per rupee" },
  { before: "End-of-month expense surprises", after: "Real-time budget dashboards with pre-commitment alerts" },
];

const MODULES = [
  { icon: "📄", title: "Accounts Payable", desc: "PayableGPT and Scanner Room automate invoice capture, matching, and payment — reducing AP team workload by 60%.", href: "/products/accounts-payable" },
  { icon: "🧾", title: "Expense Management", desc: "Policy rules, GPS mileage, and AI OCR enforce compliance automatically — no manual auditing required.", href: "/products/expense" },
  { icon: "📱", title: "Imprest Payments", desc: "Replace petty cash with tracked digital UPI advances. Real-time ledger for every rupee.", href: "/products/imprest-payments" },
  { icon: "⚡", title: "Bill Payments", desc: "BBPS-powered auto-pay for all recurring utility and SaaS bills. No more missed payments.", href: "/products/payments" },
  { icon: "🏭", title: "Procurement", desc: "Purchase-to-pay automation: RFQs, POs, vendor portal, 3-way match, and contract lifecycle.", href: "/products/procurement" },
  { icon: "✈️", title: "Travel Management", desc: "Policy-compliant bookings that auto-reconcile to expense claims — zero manual entry for finance.", href: "/products/travel" },
];

const FAQ = [
  { q: "How long does implementation take?", a: "For finance teams, Dice typically goes live in 4–8 weeks including ERP integration, workflow configuration, and user onboarding. We provide a dedicated implementation manager." },
  { q: "Does Dice replace our ERP?", a: "No — Dice works alongside your ERP. It captures and processes spend, then syncs journals, cost centers, and AP entries back to SAP, Tally, Oracle, or your system of record bidirectionally." },
  { q: "How does Dice handle GST compliance?", a: "Dice validates GST numbers at the vendor level, captures HSN/SAC codes on every invoice, and generates GST-ready reports for GSTR-1, GSTR-3B, and input tax credit reconciliation." },
  { q: "Can we configure custom approval workflows?", a: "Yes. Dice's no-code workflow builder lets finance admins configure approval chains based on amount, category, cost center, department, and more — with no developer needed." },
  { q: "What reporting does Dice provide?", a: "Real-time dashboards for budget utilisation, AP aging, expense trends, vendor spend, and more. All reports are exportable to Excel, PDF, and can be scheduled via email." },
];

export default function FinanceTeamsPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(255,92,0,0.09) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(123,47,255,0.07) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #0A0A0F 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#FF5C00] bg-[#FF5C00]/10 border border-[#FF5C00]/20 mb-6">For Finance Teams</span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              Finance automation that{" "}
              <span style={{ background: "linear-gradient(135deg, #FF5C00, #7B2FFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                actually works
              </span>{" "}
              in India
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-3xl mx-auto leading-relaxed">
              From invoice capture to vendor payment — Dice gives your finance team complete spend visibility, AI-powered automation, and real-time audit-readiness without the spreadsheets.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold shadow-lg hover:bg-[#FF7A30] transition-colors">
                Book a Demo
              </Link>
              <Link href="/customers" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-black/10 text-[#0A0A0F] font-semibold hover:border-[#FF5C00]/40 transition-colors">
                Read case studies
              </Link>
            </div>
          </AnimateInView>
        </div>
      </section>

      <ProductStatsBar stats={STATS} variant="gradient" />

      {/* Before / After */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">Before Dice vs. After Dice</h2>
            <p className="mt-4 text-[#6B7280]">Finance teams that moved to Dice say it feels like gaining an extra two team members.</p>
          </AnimateInView>
          <div className="space-y-4">
            {PAIN_POINTS.map((p, i) => (
              <AnimateInView key={i} animation="fade-up" delay={i * 60}>
                <div className="grid sm:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-black/[0.07] shadow-sm">
                  <div className="p-5 bg-[#FEF2F2] flex items-start gap-3">
                    <span className="text-red-400 text-lg shrink-0 mt-0.5">✗</span>
                    <p className="text-[#374151] text-sm leading-relaxed">{p.before}</p>
                  </div>
                  <div className="p-5 bg-[#F0FDF4] flex items-start gap-3">
                    <span className="text-green-500 text-lg shrink-0 mt-0.5">✓</span>
                    <p className="text-[#374151] text-sm leading-relaxed">{p.after}</p>
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Module grid */}
      <section className="py-16 lg:py-24 bg-[#F5F5F7] border-y border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">Every module finance teams need</h2>
            <p className="mt-4 text-[#6B7280]">Start with what's most urgent. Expand to the full platform as you go.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((mod, i) => (
              <AnimateInView key={mod.title} animation="fade-up" delay={i * 60}>
                <Link href={mod.href} className="group block rounded-2xl p-6 bg-white border border-black/[0.07] hover:border-[#FF5C00]/30 hover:shadow-lg transition-all h-full">
                  <div className="text-3xl mb-3">{mod.icon}</div>
                  <h3 className="font-bold text-[#0A0A0F] text-lg mb-2 group-hover:text-[#FF5C00] transition-colors">{mod.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{mod.desc}</p>
                  <span className="mt-4 inline-block text-[#FF5C00] text-sm font-semibold">Explore →</span>
                </Link>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance callout */}
      <section className="relative py-16 lg:py-20 bg-[#0d0d12] border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF5C00]/10 via-transparent to-[#7B2FFF]/8 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <AnimateInView animation="fade-up">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-5">
              Audit-ready. Every day. Not just quarter-end.
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
              Dice's immutable audit trail, GST validation, maker-checker controls, and real-time reporting mean your finance team is always ready — not scrambling at close.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-10">
              {[{ v: "SOC 2 Type II", i: "🔐" }, { v: "ISO 27001", i: "📜" }, { v: "GST Compliant", i: "🇮🇳" }].map((b) => (
                <div key={b.v} className="rounded-xl p-4 bg-white/5 border border-white/10 text-white/80 text-sm font-medium flex items-center justify-center gap-2">{b.i} {b.v}</div>
              ))}
            </div>
            <Link href="/contact" className="inline-flex px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold hover:bg-[#FF7A30] transition-colors">
              Book a Demo
            </Link>
          </AnimateInView>
        </div>
      </section>

      <ProductFAQ items={FAQ} title="Finance teams ask us…" />
      <SectionCTA title="Ready to modernise your finance operations?" description="Join India's leading enterprises. Go live in weeks." primaryLabel="Book a Demo" secondaryLabel="Talk to Sales" />
    </main>
  );
}
