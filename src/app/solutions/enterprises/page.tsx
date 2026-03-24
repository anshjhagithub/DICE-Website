import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";

export const metadata: Metadata = {
  title: "Dice for Enterprises | Multi-Entity Spend Management",
  description:
    "Dice scales across 500K+ employees, 150K+ vendors, and multiple entities — with no-code workflows, ERP integration, and Indian compliance out of the box.",
};

const STATS = [
  { value: "500K+", label: "employees on one platform" },
  { value: "150K+", label: "vendors managed" },
  { value: "₹12,000 Cr+", label: "transactions processed" },
  { value: "Multi-entity", label: "group-wide visibility" },
];

const ENTERPRISE_CAPABILITIES = [
  { icon: "🏢", title: "Multi-Entity Architecture", desc: "Separate ledgers per entity, subsidiary, or geography — with group-level dashboards for CFOs. Cost center hierarchies that mirror your org chart.", features: ["Entity-wise P&L and cost centers", "Intercompany reconciliation", "Country and GST-entity segregation"] },
  { icon: "🔗", title: "ERP & HRMS Integration", desc: "Dice syncs bidirectionally with your SAP, Oracle, Tally, Darwinbox, or Keka — keeping systems in sync without manual exports.", features: ["Real-time journal entries to ERP", "Employee master sync from HRMS", "Vendor master and payment sync"] },
  { icon: "⚙️", title: "No-Code Workflow Studio", desc: "Configure any approval chain, escalation, or exception rule without writing code. Finance admins build and modify workflows in minutes.", features: ["Amount, category, and cost-center rules", "WhatsApp, email, and in-app approvals", "Auto-escalation on breached SLAs"] },
  { icon: "🔐", title: "Enterprise Security & Compliance", desc: "Bank-grade security with maker-checker controls, role-based access, and immutable audit trails. SOC 2 and ISO 27001 certified.", features: ["SOC 2 Type II & ISO 27001", "Role-based access per entity/dept", "Complete audit trail — zero gaps"] },
  { icon: "📊", title: "Executive Reporting", desc: "CFO and board-ready dashboards with real-time data. Drill from group summary to transaction level. Export on demand.", features: ["Budget vs. actuals by entity", "AP aging and DPO tracking", "Spend trend analytics"] },
  { icon: "🤖", title: "AI at Enterprise Scale", desc: "PayableGPT, Scanner Room, and AI OCR are built for high volume — processing 100K+ invoices per month without manual intervention.", features: ["Batch OCR for invoice queues", "Anomaly detection at scale", "AI spend categorisation"] },
];

const FAQ = [
  { q: "How does Dice handle 500K+ employee scale?", a: "Dice's multi-tenant architecture is horizontally scalable. We serve enterprises with 500K+ employees today, processing millions of transactions monthly with 99.9% uptime SLA." },
  { q: "Can Dice support different business verticals within one conglomerate?", a: "Yes. Dice supports multiple legal entities, business units, and geographies on a single instance. Each has its own chart of accounts, approval hierarchy, and compliance rules." },
  { q: "How quickly can we onboard an enterprise deployment?", a: "A typical enterprise deployment takes 6–12 weeks depending on the number of entities, ERP complexity, and modules. We provide dedicated implementation managers and a project plan." },
  { q: "What SLA guarantees does Dice offer?", a: "Dice offers 99.9% uptime SLA with response time guarantees for critical payment workflows. Enterprise contracts include dedicated support and escalation channels." },
];

const CUSTOMERS = [
  { name: "Bata", industry: "Retail", scale: "5,000+ employees" },
  { name: "Piramal Group", industry: "Conglomerate", scale: "Multi-entity" },
  { name: "Bajaj Electricals", industry: "Manufacturing", scale: "Enterprise P2P" },
  { name: "IDFC First Bank", industry: "Banking", scale: "Digital transformation" },
  { name: "Nykaa", industry: "E-commerce", scale: "Rapid scale" },
  { name: "Carlsberg India", industry: "FMCG", scale: "Multi-location" },
];

export default function EnterprisesPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(123,47,255,0.09) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(255,92,0,0.07) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #0A0A0F 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#7B2FFF] bg-[#7B2FFF]/10 border border-[#7B2FFF]/20 mb-6">For Enterprises</span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              Built for{" "}
              <span style={{ background: "linear-gradient(135deg, #7B2FFF, #FF5C00)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                enterprise complexity
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-3xl mx-auto leading-relaxed">
              Multi-entity architecture, no-code workflows, ERP integration, and AI automation — all on a single platform designed for Indian enterprise reality.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold shadow-lg hover:bg-[#FF7A30] transition-colors">Book a Demo</Link>
              <Link href="/customers" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-black/10 text-[#0A0A0F] font-semibold hover:border-[#FF5C00]/40 transition-colors">Customer stories</Link>
            </div>
          </AnimateInView>
        </div>
      </section>

      <ProductStatsBar stats={STATS} variant="dark" />

      {/* Capabilities */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">Enterprise-grade in every dimension</h2>
            <p className="mt-4 text-[#6B7280]">Not a mid-market tool stretched to enterprise. Built for scale from day one.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENTERPRISE_CAPABILITIES.map((cap, i) => (
              <AnimateInView key={cap.title} animation="fade-up" delay={i * 60}>
                <div className="rounded-2xl p-6 bg-[#F5F5F7] border border-black/[0.06] hover:bg-white hover:shadow-lg hover:border-[#7B2FFF]/20 transition-all h-full">
                  <div className="text-3xl mb-3">{cap.icon}</div>
                  <h3 className="font-bold text-[#0A0A0F] text-lg mb-2">{cap.title}</h3>
                  <p className="text-[#6B7280] text-sm mb-4 leading-relaxed">{cap.desc}</p>
                  <ul className="space-y-1.5">
                    {cap.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-[#374151]">
                        <span className="text-[#7B2FFF] font-bold">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Customers */}
      <section className="py-16 lg:py-20 bg-[#F5F5F7] border-y border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A0A0F]">Enterprises that trust Dice</h2>
          </AnimateInView>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CUSTOMERS.map((c, i) => (
              <AnimateInView key={c.name} animation="fade-up" delay={i * 40}>
                <div className="rounded-xl p-4 bg-white border border-black/[0.07] text-center hover:shadow-md transition-all">
                  <div className="font-bold text-[#0A0A0F] text-sm">{c.name}</div>
                  <div className="text-[#6B7280] text-xs mt-1">{c.industry}</div>
                  <div className="text-[#FF5C00] text-[10px] font-medium mt-1">{c.scale}</div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      <ProductFAQ items={FAQ} title="Enterprise questions" />
      <SectionCTA title="Scale spend management across your enterprise" description="Talk to our enterprise team and get a custom proposal." primaryLabel="Book a Demo" secondaryLabel="Talk to Enterprise Sales" />
    </main>
  );
}
