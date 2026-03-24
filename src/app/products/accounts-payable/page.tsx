import type { Metadata } from "next";
import { ProductSubNav } from "@/components/shared/ProductSubNav";
import { ProductHeroSection } from "@/components/shared/ProductHeroSection";
import { ProductFeatureSection } from "@/components/shared/ProductFeatureSection";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Accounts Payable | Dice",
  description:
    "Seamless finance — intelligent invoicing, AI OCR capture, credit notes, budgets, settlements, PayableGPT and maker-checker compliance for Indian enterprises.",
  openGraph: {
    title: "Accounts Payable | Dice",
    description: "Empower your finance teams with intelligent invoicing and foster vendor relationships with on-time payments.",
  },
};

const STATS = [
  { value: "95%", label: "reduction in manual invoice entry" },
  { value: "3×", label: "faster payment cycles" },
  { value: "₹0", label: "manual data entry with OCR" },
  { value: "100%", label: "compliance & audit trail" },
];

const FAQ_ITEMS = [
  {
    q: "What is Scanner Room and how does it work?",
    a: "Scanner Room is Dice's AI-powered email-to-ERP pipeline. It reads invoices from your AP inbox, extracts all line items using OCR and AI agents, validates against POs, and routes for approval — all with zero manual intervention.",
  },
  {
    q: "How does PayableGPT automate accounts payable?",
    a: "PayableGPT is a conversational AI built into the Dice AP module. Finance teams can query payment status, approve invoices, detect anomalies, and generate reports using natural language — without navigating complex menus.",
  },
  {
    q: "Does Dice support multi-entity and multi-currency AP?",
    a: "Yes. Dice AP supports multiple legal entities, cost centers, and currencies. Ledgers are segregated per entity and settlement reports can be generated for any date range and entity combination.",
  },
  {
    q: "What ERP systems does Dice integrate with?",
    a: "Dice integrates with SAP, Oracle NetSuite, Tally, Microsoft Dynamics, Zoho Books, and custom ERP systems via REST APIs and webhooks.",
  },
  {
    q: "How is the maker-checker control enforced?",
    a: "Every payment or approval action is subject to configurable maker-checker workflows. Finance admins set who can initiate, review, and approve; all actions are logged in an immutable audit trail.",
  },
];

const FEATURES = [
  {
    badge: "AI-Powered",
    title: "Scanner Room: email-to-ERP in seconds",
    description:
      "Dice's AI agents read every invoice that lands in your AP inbox. OCR extracts vendor names, line items, tax, and totals with 99%+ accuracy — then routes automatically to the right approver based on your workflows.",
    bullets: [
      { text: "Auto-capture from email, WhatsApp, or upload" },
      { text: "AI line-item extraction with field mapping" },
      { text: "Duplicate detection and PO-matching before approval" },
    ],
    imagePath: "/images/accounts-payable/hero.jpg",
    imageAlt: "Scanner Room invoice capture",
    placeholderLabel: "AI invoice capture interface",
    reverse: false,
    variant: "default" as const,
  },
  {
    badge: "PayableGPT",
    title: "Conversational AP with PayableGPT",
    description:
      "Ask PayableGPT anything: 'Which invoices are overdue?' or 'Approve all Infosys invoices under ₹5 lakh.' AI understands intent, pulls live data, and acts — turning your entire AP workflow into a conversation.",
    bullets: [
      { text: "Natural language invoice queries and approvals" },
      { text: "Anomaly detection and duplicate flagging" },
      { text: "Scheduled payment summaries via WhatsApp" },
    ],
    imagePath: "/images/accounts-payable/invoice-matching.jpg",
    imageAlt: "PayableGPT interface",
    placeholderLabel: "PayableGPT conversational AP",
    reverse: true,
    variant: "surface" as const,
  },
  {
    badge: "3-Way Matching",
    title: "Automated invoice matching",
    description:
      "Eliminate manual reconciliation with intelligent 3-way matching across purchase orders, goods receipts, and invoices. Discrepancies are flagged instantly — matched invoices flow straight to payment.",
    bullets: [
      { text: "PO ↔ GRN ↔ Invoice automated match" },
      { text: "Tolerance rules for quantity and value variances" },
      { text: "One-click exception resolution" },
    ],
    imagePath: "/images/accounts-payable/invoice-matching.jpg",
    imageAlt: "3-way invoice matching",
    placeholderLabel: "3-way invoice matching dashboard",
    reverse: false,
    variant: "default" as const,
  },
  {
    badge: "Budget Control",
    title: "Credit notes, advances & budget tracking",
    description:
      "Issue credit notes, track vendor advances, set departmental budgets, and monitor provisions — all in real time. Finance teams get complete visibility into committed vs. actual spend before invoices are even raised.",
    bullets: [
      { text: "Credit note issuance and adjustment tracking" },
      { text: "Advance payment and recovery reconciliation" },
      { text: "Real-time budget utilization alerts" },
      { text: "Provision management for period-end close" },
    ],
    imagePath: "/images/accounts-payable/hero.jpg",
    imageAlt: "Budget tracking and credit notes",
    placeholderLabel: "Budget and credit note management",
    reverse: true,
    variant: "surface" as const,
  },
];

export default function AccountsPayableProductPage() {
  return (
    <main className="relative min-h-screen">
      <ProductSubNav />
      <ProductHeroSection
        badge="Accounts Payable"
        title="Seamless"
        titleHighlight="Finance"
        description="Empower your finance teams with intelligent invoicing and on-time vendor payments. Scanner Room and PayableGPT bring AI to every step of your AP cycle."
        primaryCta={{ label: "Book a Demo", href: "/contact" }}
        secondaryCta={{ label: "Explore product", href: "#features" }}
        stats={[
          { value: "500K+", label: "employees on platform" },
          { value: "150K+", label: "vendors managed" },
          { value: "₹1.5B+", label: "invoices processed" },
        ]}
        imagePath="/images/accounts-payable/hero.jpg"
        imageAlt="Accounts payable dashboard"
        placeholderLabel="Accounts Payable dashboard"
      />

      <ProductStatsBar stats={STATS} />

      {/* Features */}
      <div id="features">
        {FEATURES.map((f) => (
          <ProductFeatureSection key={f.title} {...f} />
        ))}
      </div>

      {/* Maker-Checker Compliance Section */}
      <section className="relative py-16 lg:py-24 bg-[#0d0d12] border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/10 via-transparent to-dice-secondary/8" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
              Compliance you can <span className="text-gradient-primary">trust</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Every payment goes through real-time policy checks. Maker-checker controls ensure no single person can approve their own spend.
            </p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🔒",
                title: "Maker-Checker Controls",
                desc: "Configurable approval hierarchies. No single point of failure.",
              },
              {
                icon: "📋",
                title: "Immutable Audit Trail",
                desc: "Every action logged with user, timestamp, and reason. GST compliant.",
              },
              {
                icon: "⚡",
                title: "Real-Time Policy Checks",
                desc: "Invoices validated against PO, budget, and vendor terms before release.",
              },
              {
                icon: "🏦",
                title: "Settlement Tracking",
                desc: "Consolidated ledgers with per-vendor, per-period breakdowns.",
              },
              {
                icon: "🤝",
                title: "Vendor Portal",
                desc: "Vendors track their own invoice status, reducing AP team queries by 60%.",
              },
              {
                icon: "📊",
                title: "ERP Integration",
                desc: "Native sync with SAP, Oracle, Tally, and all major ERPs via API.",
              },
            ].map((item) => (
              <AnimateInView key={item.title} animation="fade-up">
                <div className="rounded-xl p-6 bg-white/5 border border-white/10 hover:bg-white/8 hover:border-white/20 transition-all">
                  <div className="text-2xl mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      <ProductFAQ items={FAQ_ITEMS} />
      <SectionCTA
        title="Ready to modernise your AP operations?"
        description="Join 500K+ employees and 150K+ vendors on India's most holistic spend platform."
        primaryLabel="Book a Demo"
        secondaryLabel="Talk to Sales"
      />
    </main>
  );
}
