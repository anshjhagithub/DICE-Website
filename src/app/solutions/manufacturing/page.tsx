import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";

export const metadata: Metadata = {
  title: "Dice for Manufacturing | P2P Automation & Vendor Management",
  description:
    "Dice streamlines procurement-to-pay for manufacturers — with vendor portals, 3-way matching, GRN automation, and multi-plant cost visibility.",
};

const STATS = [
  { value: "70%", label: "faster PO cycle time" },
  { value: "100%", label: "3-way match automation" },
  { value: "Zero", label: "duplicate payments" },
  { value: "Multi-plant", label: "cost center visibility" },
];

const USE_CASES = [
  {
    icon: "🏭",
    title: "Direct & Indirect Procurement",
    desc: "Manage both direct material POs (raw materials, components) and indirect spend (maintenance, services, consumables) on a single platform. P2P from request to vendor payment.",
    tags: ["BoM-linked POs", "Vendor portals", "E-negotiation"],
  },
  {
    icon: "📦",
    title: "GRN & 3-Way Matching",
    desc: "Auto-match PO → GRN → Invoice at line-item level. Block mismatched payments before they reach AP. Full audit trail from order to settlement.",
    tags: ["Auto 3-way match", "GRN capture", "Variance reports"],
  },
  {
    icon: "🤝",
    title: "Vendor Management Portal",
    desc: "Onboard vendors digitally. Vendors upload invoices, track payment status, and respond to RFQs — reducing AP team effort by 60%.",
    tags: ["Vendor self-service", "KYC validation", "Payment status tracking"],
  },
  {
    icon: "💰",
    title: "Multi-Plant Cost Control",
    desc: "Allocate spend by plant, cost center, and project. Compare plant-wise procurement performance on real-time dashboards.",
    tags: ["Plant-wise budgets", "Cost center allocation", "CapEx vs OpEx"],
  },
  {
    icon: "🧾",
    title: "Advance & Imprest Management",
    desc: "Plant-level advances for site workers and supervisors via UPI — tracked digitally from issuance to reconciliation. Zero cash handling.",
    tags: ["UPI-based advances", "Real-time tracking", "Automatic reconciliation"],
  },
  {
    icon: "📊",
    title: "Manufacturing Analytics",
    desc: "Procurement cycle times, vendor scorecards, savings vs. budget, and spend category breakdowns — all in one dashboard.",
    tags: ["Vendor scorecards", "Cycle time analytics", "Budget vs. actuals"],
  },
];

const ERP_LIST = [
  { name: "SAP", detail: "Bidirectional PO, GRN, AP sync" },
  { name: "Oracle", detail: "Real-time financial data exchange" },
  { name: "Microsoft Dynamics", detail: "Full P2P integration" },
  { name: "Tally Prime", detail: "Journal entries and vouchers" },
];

const FAQ = [
  { q: "Can Dice handle both direct and indirect procurement?", a: "Yes. Dice supports BoM-linked direct POs for raw materials as well as indirect spend — services, maintenance, and consumables — all with configurable approval chains and 3-way matching." },
  { q: "How does GRN auto-matching work?", a: "When a GRN is created in your ERP or via Dice's mobile app at the plant, Dice automatically matches it against the open PO and the received invoice at line-item level. Discrepancies are flagged for review." },
  { q: "Can field workers raise purchase requests?", a: "Yes. Dice's mobile app lets shop floor supervisors and site managers raise PRs, get approvals, and receive digital advances — without needing a laptop or ERP access." },
  { q: "How do vendor portals work?", a: "Vendors get a dedicated portal to upload invoices, view PO status, track payment schedules, and respond to RFQs. No email back-and-forth, no paper invoices." },
];

export default function ManufacturingPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(0,200,150,0.09) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(255,92,0,0.07) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #0A0A0F 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#00C896] bg-[#00C896]/10 border border-[#00C896]/20 mb-6">For Manufacturing</span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              P2P automation for{" "}
              <span style={{ background: "linear-gradient(135deg, #00C896, #FF5C00)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                factory-floor reality
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-3xl mx-auto leading-relaxed">
              From direct material POs to plant-level imprest advances — Dice gives manufacturing companies a single platform to manage every rupee from raw material to reconciliation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold shadow-lg hover:bg-[#FF7A30] transition-colors">Book a Demo</Link>
              <Link href="/products/procurement" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-black/10 text-[#0A0A0F] font-semibold hover:border-[#FF5C00]/40 transition-colors">See Procurement →</Link>
            </div>
          </AnimateInView>
        </div>
      </section>

      <ProductStatsBar stats={STATS} variant="gradient" />

      {/* Use cases */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">Built for every manufacturing spend scenario</h2>
            <p className="mt-4 text-[#6B7280]">From the shop floor to the CFO dashboard.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc, i) => (
              <AnimateInView key={uc.title} animation="fade-up" delay={i * 60}>
                <div className="rounded-2xl p-6 bg-[#F5F5F7] border border-black/[0.06] hover:bg-white hover:shadow-lg hover:border-[#00C896]/20 transition-all h-full">
                  <div className="text-3xl mb-3">{uc.icon}</div>
                  <h3 className="font-bold text-[#0A0A0F] text-lg mb-2">{uc.title}</h3>
                  <p className="text-[#6B7280] text-sm mb-4 leading-relaxed">{uc.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {uc.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#00C896]/10 text-[#00875A]">{tag}</span>
                    ))}
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* ERP integrations callout */}
      <section className="py-16 lg:py-20 bg-[#F5F5F7] border-y border-black/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl text-[#0A0A0F]">Works with your manufacturing ERP</h2>
            <p className="mt-4 text-[#6B7280]">Dice plugs into your existing stack — no rip-and-replace.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ERP_LIST.map((e, i) => (
              <AnimateInView key={e.name} animation="fade-up" delay={i * 60}>
                <div className="rounded-xl p-5 bg-white border border-black/[0.07] text-center hover:shadow-md transition-all">
                  <div className="font-bold text-[#0A0A0F] text-lg">{e.name}</div>
                  <div className="text-[#6B7280] text-xs mt-1">{e.detail}</div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      <ProductFAQ items={FAQ} title="Manufacturing teams ask us…" />
      <SectionCTA title="Ready to digitise your plant procurement?" description="Bajaj Electricals, NephroPlus, and more — see how manufacturers use Dice." primaryLabel="Book a Demo" secondaryLabel="See procurement module" secondaryHref="/products/procurement" />
    </main>
  );
}
