import type { Metadata } from "next";
import { ProductSubNav } from "@/components/shared/ProductSubNav";
import { ProductHeroSection } from "@/components/shared/ProductHeroSection";
import { ProductFeatureSection } from "@/components/shared/ProductFeatureSection";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Bill Payments | Dice",
  description:
    "One-stop billing solution — monitor recurring payments through one-click automation for all your utility bills and subscriptions. Powered by Bharat Connect (BBPS) and Setu.",
  openGraph: {
    title: "Bill Payments | Dice",
    description: "Monitor recurring payments through one-click automation for all your utility bills and subscriptions.",
  },
};

const STATS = [
  { value: "1-click", label: "auto-pay setup" },
  { value: "100+", label: "biller categories" },
  { value: "₹0", label: "missed payments with alerts" },
  { value: "BBPS", label: "Bharat Connect network" },
];

const FAQ_ITEMS = [
  {
    q: "What is Bharat Connect (BBPS) and how does Dice use it?",
    a: "Bharat Connect (formerly BBPS) is India's centralized bill payment network covering 100+ biller categories including electricity, water, gas, telecom, and insurance. Dice is integrated directly with BBPS via Setu, enabling your company to pay any BBPS-registered biller with auto-fetch of bill amounts.",
  },
  {
    q: "Can Dice handle SaaS subscription renewals?",
    a: "Yes. Dice's subscription lifecycle manager tracks renewal dates, auto-fetches invoices from integrated SaaS vendors (AWS, Salesforce, Google Workspace, etc.), and routes for approval before auto-paying — preventing surprise renewals and unused subscriptions.",
  },
  {
    q: "How does auto-pay work for utility bills?",
    a: "Once auto-pay is configured for a biller (e.g., your office electricity connection), Dice auto-fetches the bill on its due cycle, sends a notification with the amount, and pays automatically if it's within the configured threshold — or routes for approval if it exceeds it.",
  },
  {
    q: "What happens if a payment fails?",
    a: "Dice automatically retries failed payments and alerts the designated finance contact via email, WhatsApp, and in-app notification. An escalation chain ensures no payment falls through the cracks.",
  },
  {
    q: "Can I manage bills for multiple office locations?",
    a: "Yes. Bill Payments supports multi-entity and multi-location setups. Bills are tagged by location and cost center, giving you a consolidated view with per-location drill-downs.",
  },
];

const FEATURES = [
  {
    badge: "BBPS Powered",
    title: "Fetch and pay any utility bill automatically",
    description:
      "Connected directly to Bharat Connect (BBPS) via Setu, Dice can auto-fetch your company's electricity, water, gas, telecom, and insurance bills. Set a threshold and let the system pay — you only see exceptions.",
    bullets: [
      { text: "100+ biller categories on the BBPS network" },
      { text: "Auto-fetch bill amounts before due dates" },
      { text: "Smart threshold-based auto-payment" },
    ],
    imagePath: "/images/bill-payments/hero.jpg",
    imageAlt: "BBPS bill payment interface",
    placeholderLabel: "BBPS integrated bill payment dashboard",
    reverse: false,
    variant: "default" as const,
  },
  {
    badge: "Subscriptions",
    title: "Subscription lifecycle management",
    description:
      "Stop paying for forgotten SaaS tools. Dice tracks every subscription renewal, surfaces upcoming payments, and gives you one place to approve, cancel, or renegotiate — before the card gets charged.",
    bullets: [
      { text: "All SaaS subscriptions visible in one dashboard" },
      { text: "30/15/7-day renewal alerts to the right approver" },
      { text: "Integrations with AWS, Google, Salesforce, and 200+ tools" },
    ],
    imagePath: "/images/bill-payments/hero.jpg",
    imageAlt: "Subscription management dashboard",
    placeholderLabel: "SaaS subscription lifecycle management",
    reverse: true,
    variant: "surface" as const,
  },
  {
    badge: "Multi-location",
    title: "One view for all offices and entities",
    description:
      "Whether you manage bills for 2 offices or 200, Dice consolidates everything. Each location has its own bill queue, cost center tagging, and approval chain — giving HQ a unified ledger and local teams autonomy.",
    bullets: [
      { text: "Multi-entity and multi-location bill management" },
      { text: "Cost center tagging for accurate allocation" },
      { text: "Consolidated and per-location payment reports" },
    ],
    imagePath: "/images/bill-payments/hero.jpg",
    imageAlt: "Multi-location bill management",
    placeholderLabel: "Multi-location bill payments dashboard",
    reverse: false,
    variant: "default" as const,
  },
];

const BILL_CATEGORIES = [
  { icon: "⚡", label: "Electricity" },
  { icon: "💧", label: "Water & Gas" },
  { icon: "📱", label: "Telecom" },
  { icon: "🌐", label: "Internet" },
  { icon: "🏥", label: "Insurance" },
  { icon: "☁️", label: "SaaS & Cloud" },
  { icon: "📡", label: "DTH & Cable" },
  { icon: "🏛️", label: "Municipal Taxes" },
];

export default function PaymentsProductPage() {
  return (
    <main className="relative min-h-screen">
      <ProductSubNav />
      <ProductHeroSection
        badge="Bill Payments"
        title="One-Stop"
        titleHighlight="Billing Solution"
        description="Monitor recurring payments through one-click automation for all your utility bills and subscriptions. Zero missed payments, zero manual entry."
        primaryCta={{ label: "Book a Demo", href: "/contact" }}
        secondaryCta={{ label: "See features", href: "#features" }}
        stats={[
          { value: "100+", label: "biller categories" },
          { value: "₹0", label: "missed payments" },
          { value: "BBPS", label: "network powered" },
        ]}
        imagePath="/images/bill-payments/hero.jpg"
        imageAlt="Dice bill payments dashboard"
        placeholderLabel="Bill payments automation interface"
      />

      <ProductStatsBar stats={STATS} />

      {/* Biller categories */}
      <section className="py-12 lg:py-16 bg-section-white border-b border-dice-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-10">
            <p className="text-dice-muted font-medium text-sm uppercase tracking-widest">Bill categories supported via BBPS & direct integrations</p>
          </AnimateInView>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
            {BILL_CATEGORIES.map((c) => (
              <AnimateInView key={c.label} animation="fade-up">
                <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-dice-border hover:border-dice-primary/40 hover:shadow-md transition-all group">
                  <span className="text-xl group-hover:scale-110 transition-transform">{c.icon}</span>
                  <span className="text-dice-black text-xs font-medium text-center leading-tight">{c.label}</span>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      <div id="features">
        {FEATURES.map((f) => (
          <ProductFeatureSection key={f.title} {...f} />
        ))}
      </div>

      {/* Auto-pay value section */}
      <section className="relative py-16 lg:py-24 bg-[#0d0d12] border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/10 via-transparent to-dice-secondary/8" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Never miss a payment <span className="text-gradient-primary">again</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Auto-pay, smart alerts, and approval workflows mean your team can stop chasing invoices and start focusing on what matters.
            </p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🔄", title: "Auto-Pay", desc: "Set it once. Bills are paid automatically within your threshold." },
              { icon: "🔔", title: "Smart Alerts", desc: "30/15/7-day reminders via email, WhatsApp, and in-app." },
              { icon: "⚡", title: "Instant Payment", desc: "UPI, NEFT, RTGS, and IMPS payment modes supported." },
              { icon: "📈", title: "Spend Analytics", desc: "Track bill trends, identify savings, export for tax." },
              { icon: "✅", title: "Approval Workflows", desc: "High-value bills require manager sign-off before payment." },
              { icon: "🏢", title: "Multi-Office", desc: "Manage bills for all branches from one dashboard." },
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
        title="Automate every recurring payment today"
        description="Join enterprises saving hundreds of hours annually on bill management with Dice."
        primaryLabel="Book a Demo"
        secondaryLabel="Talk to Sales"
      />
    </main>
  );
}
