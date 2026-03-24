import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";

export const metadata: Metadata = {
  title: "Dice for FMCG & Retail | Multi-Location Spend Management",
  description:
    "Dice helps FMCG and retail companies manage multi-location utility bills, imprest settlements, field expense reimbursements, and vendor payments at scale.",
};

const STATS = [
  { value: "Pan-India", label: "multi-location coverage" },
  { value: "₹0", label: "cash handling needed" },
  { value: "Real-time", label: "spend visibility per location" },
  { value: "100%", label: "policy compliance" },
];

const CHALLENGES = [
  {
    challenge: "Multi-location utility bill overload",
    solution: "BBPS-powered auto-fetch and auto-pay for electricity, water, internet, and gas bills across all stores and depots.",
    icon: "⚡",
    product: "Bill Payments",
    href: "/products/payments",
  },
  {
    challenge: "Field sales expense chaos",
    solution: "UPI advances, GPS mileage tracking, and AI OCR receipts for your field sales force — with same-day reimbursements.",
    icon: "🏎️",
    product: "Expense",
    href: "/products/expense",
  },
  {
    challenge: "Store-level petty cash with no visibility",
    solution: "Replace cash wallets with digital QR-based imprest — every advance tracked digitally from issuance to reconciliation.",
    icon: "📱",
    product: "Imprest",
    href: "/products/imprest-payments",
  },
  {
    challenge: "Vendor payment delays hurting margins",
    solution: "AI invoice matching and BBPS-integrated payments ensure vendors are paid on time — improving terms and margins.",
    icon: "🤝",
    product: "Accounts Payable",
    href: "/products/accounts-payable",
  },
  {
    challenge: "No visibility on distributor spend",
    solution: "Centralise distributor advances, promotional spend, and trade margins on Dice with full P&L attribution.",
    icon: "📊",
    product: "Procurement",
    href: "/products/procurement",
  },
  {
    challenge: "Sales team travel costs spiralling",
    solution: "Book policy-compliant flights, hotels, and local transport centrally — reconciled to expense claims automatically.",
    icon: "✈️",
    product: "Travel",
    href: "/products/travel",
  },
];

const CUSTOMERS_FMCG = [
  { name: "Haldiram's", note: "Pan-India utility & imprest" },
  { name: "Bata", note: "Multi-store expense management" },
  { name: "Carlsberg India", note: "Vendor payment automation" },
  { name: "Nykaa", note: "Rapid expansion finance ops" },
];

const FAQ = [
  { q: "How does Dice handle 500+ store locations?", a: "Dice's multi-location architecture lets you configure location-specific budgets, approval hierarchies, and cost centers — while maintaining group-level dashboards for HQ." },
  { q: "Can distributors and trade partners use Dice?", a: "Yes. Dice's vendor portal allows distributors to upload invoices, view credit notes, and track payment status — reducing reconciliation calls significantly." },
  { q: "How does imprest work for field sales reps?", a: "Field reps receive a QR code or virtual UPI ID. They load advances from the app, make payments at vendors, and submit receipts via photo. Everything reconciles automatically to their ledger." },
  { q: "Does Dice work offline?", a: "Core data entry functions (expense submission, receipt capture) work offline and sync automatically when connectivity is restored — important for field reps in low-coverage areas." },
];

export default function FMCGPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(255,92,0,0.09) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(0,200,150,0.07) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #0A0A0F 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#FF5C00] bg-[#FF5C00]/10 border border-[#FF5C00]/20 mb-6">For FMCG & Retail</span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              Spend management for{" "}
              <span style={{ background: "linear-gradient(135deg, #FF5C00, #00C896)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                pan-India operations
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-3xl mx-auto leading-relaxed">
              From store-level imprest to field sales reimbursements, multi-location utility bills to distributor payments — Dice gives FMCG and retail companies complete spend control at scale.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold shadow-lg hover:bg-[#FF7A30] transition-colors">Book a Demo</Link>
              <Link href="/customers" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-black/10 text-[#0A0A0F] font-semibold hover:border-[#FF5C00]/40 transition-colors">See customer stories</Link>
            </div>
          </AnimateInView>
        </div>
      </section>

      <ProductStatsBar stats={STATS} variant="gradient" />

      {/* Challenge → Solution */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">FMCG spend challenges, solved</h2>
            <p className="mt-4 text-[#6B7280]">Every pain point unique to your industry — addressed by Dice.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHALLENGES.map((c, i) => (
              <AnimateInView key={c.challenge} animation="fade-up" delay={i * 60}>
                <Link href={c.href} className="group block rounded-2xl overflow-hidden border border-black/[0.07] bg-[#F5F5F7] hover:bg-white hover:shadow-lg hover:border-[#FF5C00]/20 transition-all h-full">
                  <div className="p-6">
                    <div className="text-3xl mb-3">{c.icon}</div>
                    <div className="mb-4">
                      <div className="text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mb-1">The challenge</div>
                      <p className="text-[#374151] text-sm font-medium">{c.challenge}</p>
                    </div>
                    <div className="border-t border-black/[0.06] pt-4">
                      <div className="text-xs font-bold text-[#FF5C00] uppercase tracking-widest mb-1">Dice solution</div>
                      <p className="text-[#6B7280] text-sm leading-relaxed">{c.solution}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-4">
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FF5C00]/10 text-[#FF5C00] group-hover:bg-[#FF5C00] group-hover:text-white transition-colors">
                      {c.product} module →
                    </span>
                  </div>
                </Link>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* FMCG Customers */}
      <section className="py-16 lg:py-20 bg-[#0d0d12] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF5C00]/10 via-transparent to-[#00C896]/8 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">FMCG & retail brands that trust Dice</h2>
          </AnimateInView>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {CUSTOMERS_FMCG.map((c, i) => (
              <AnimateInView key={c.name} animation="fade-up" delay={i * 60}>
                <div className="rounded-xl p-5 bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-all">
                  <div className="font-bold text-white text-sm">{c.name}</div>
                  <div className="text-white/50 text-xs mt-1">{c.note}</div>
                </div>
              </AnimateInView>
            ))}
          </div>
          <AnimateInView animation="fade-up" className="text-center mt-8">
            <Link href="/customers" className="inline-flex px-6 py-3 rounded-full bg-[#FF5C00] text-white font-semibold hover:bg-[#FF7A30] transition-colors text-sm">
              Read their stories →
            </Link>
          </AnimateInView>
        </div>
      </section>

      <ProductFAQ items={FAQ} title="FMCG & retail teams ask us…" />
      <SectionCTA title="Control every rupee across every location" description="Pan-India spend management, built for FMCG and retail scale." primaryLabel="Book a Demo" secondaryLabel="See imprest payments" secondaryHref="/products/imprest-payments" />
    </main>
  );
}
