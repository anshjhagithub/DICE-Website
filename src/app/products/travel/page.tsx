import type { Metadata } from "next";
import { ProductSubNav } from "@/components/shared/ProductSubNav";
import { ProductHeroSection } from "@/components/shared/ProductHeroSection";
import { ProductFeatureSection } from "@/components/shared/ProductFeatureSection";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Travel Management | Dice",
  description:
    "First class travel experience — book policy-compliant flights, hotels, and buses. Centralized travel desk, corporate wallets, forex, visa, and expense reconciliation.",
  openGraph: {
    title: "Travel Management | Dice",
    description: "Dice enables your users to plan and book business trips and reconcile them with expenses.",
  },
};

const STATS = [
  { value: "100%", label: "policy automation" },
  { value: "40%", label: "average savings on travel" },
  { value: "3 min", label: "average booking time" },
  { value: "24/7", label: "travel desk support" },
];

const FAQ_ITEMS = [
  {
    q: "Which travel suppliers does Dice integrate with?",
    a: "Dice has deep integrations with Cleartrip for flights, hotels, and trains. We also support other aggregators via our open API. International bookings are covered through partner networks.",
  },
  {
    q: "How does policy compliance work for travel bookings?",
    a: "Travel policies are set by your admin (e.g., max hotel rate by city, booking class, advance booking window). When an employee books, Dice enforces these rules in real time — out-of-policy options require manager approval, keeping compliance automatic.",
  },
  {
    q: "Can employees self-book or does everything go through the travel desk?",
    a: "Both models are supported. Dice offers self-booking with policy guardrails, a centralized travel desk mode where all bookings are managed by designated agents, and a hybrid mode — employees self-book, the desk handles exceptions.",
  },
  {
    q: "How does Dice handle travel expense reconciliation?",
    a: "All travel bookings made through Dice are automatically created as expense claims with merchant details, amounts, and categories pre-filled. Employees just confirm and submit — no manual entry needed.",
  },
  {
    q: "Does Dice support forex and visa services?",
    a: "Yes. Dice offers integrated forex card ordering and visa assistance as allied services, making Dice a one-stop platform for the entire business travel lifecycle.",
  },
];

const FEATURES = [
  {
    badge: "Policy Compliance",
    title: "Book flights, hotels & buses — all policy-compliant",
    description:
      "Employees browse real inventory with your company policies baked in. Out-of-policy options are flagged, not blocked — keeping teams moving while finance stays in control.",
    bullets: [
      { text: "Cleartrip-powered inventory for flights, hotels, trains, buses" },
      { text: "City-specific hotel rate caps and class-of-travel rules" },
      { text: "One-click approval requests for out-of-policy bookings" },
    ],
    imagePath: "/images/travel/hero.jpg",
    imageAlt: "Travel booking interface",
    placeholderLabel: "Travel booking with policy compliance",
    reverse: false,
    variant: "default" as const,
  },
  {
    badge: "Travel Desk",
    title: "Centralized travel desk management",
    description:
      "Give your travel manager superpowers. Route all booking requests through a single dashboard, manage approvals, and get real-time visibility into every trip — with WhatsApp notifications for approvers.",
    bullets: [
      { text: "Unified booking queue for all travel requests" },
      { text: "Approval workflows across Dice, email, and WhatsApp" },
      { text: "Real-time trip status and traveler location tracking" },
    ],
    imagePath: "/images/travel/hero.jpg",
    imageAlt: "Travel desk management",
    placeholderLabel: "Centralized travel desk dashboard",
    reverse: true,
    variant: "surface" as const,
  },
  {
    badge: "Expense Sync",
    title: "Automatic expense reconciliation",
    description:
      "Every Dice booking auto-generates an expense record. When the trip ends, employees see pre-filled claims — they confirm, attach any extras, and submit for reimbursement in minutes.",
    bullets: [
      { text: "Auto-populated claims from booking records" },
      { text: "Per-diem calculation based on travel policy" },
      { text: "Mileage and local transport integration" },
    ],
    imagePath: "/images/travel/reconciliation.jpg",
    imageAlt: "Expense reconciliation",
    placeholderLabel: "Travel expense reconciliation dashboard",
    reverse: false,
    variant: "default" as const,
  },
  {
    badge: "Allied Services",
    title: "Forex, visa & more in one platform",
    description:
      "Business travel extends beyond flights and hotels. Dice offers integrated forex card ordering, visa assistance, and airport transfers — all within the same platform your team already uses.",
    bullets: [
      { text: "Multi-currency forex card ordering and top-up" },
      { text: "Visa documentation assistance for key destinations" },
      { text: "Airport transfer and cab booking integration" },
    ],
    imagePath: "/images/travel/hero.jpg",
    imageAlt: "Allied travel services",
    placeholderLabel: "Forex and visa allied services",
    reverse: true,
    variant: "surface" as const,
  },
];

const TRAVEL_MODES = [
  { icon: "✈️", label: "Flights", desc: "Domestic & international" },
  { icon: "🏨", label: "Hotels", desc: "Curated & negotiated rates" },
  { icon: "🚌", label: "Buses & Trains", desc: "Intercity travel" },
  { icon: "💱", label: "Forex", desc: "Multi-currency cards" },
  { icon: "🛂", label: "Visa", desc: "Documentation support" },
  { icon: "🚗", label: "Ground", desc: "Cab and transfer booking" },
];

export default function TravelProductPage() {
  return (
    <main className="relative min-h-screen">
      <ProductSubNav />
      <ProductHeroSection
        badge="Travel Management"
        title="First Class"
        titleHighlight="Travel Experience"
        description="Dice enables your teams to plan and book business trips and automatically reconcile them with expenses. Powered by Cleartrip and leading travel aggregators."
        primaryCta={{ label: "Book a Demo", href: "/contact" }}
        secondaryCta={{ label: "See features", href: "#features" }}
        stats={[
          { value: "500K+", label: "employees on platform" },
          { value: "100%", label: "policy automation" },
          { value: "40%", label: "avg travel savings" },
        ]}
        imagePath="/images/travel/hero.jpg"
        imageAlt="Dice travel management dashboard"
        placeholderLabel="Corporate travel booking interface"
      />

      <ProductStatsBar stats={STATS} />

      {/* Travel modes strip */}
      <section className="py-12 lg:py-16 bg-section-white border-b border-dice-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-10">
            <p className="text-dice-muted font-medium text-sm uppercase tracking-widest">Everything covered under one platform</p>
          </AnimateInView>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {TRAVEL_MODES.map((m) => (
              <AnimateInView key={m.label} animation="fade-up">
                <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white border border-dice-border hover:border-dice-primary/40 hover:shadow-md transition-all group">
                  <span className="text-2xl group-hover:scale-110 transition-transform">{m.icon}</span>
                  <span className="font-semibold text-dice-black text-sm">{m.label}</span>
                  <span className="text-dice-muted text-xs text-center">{m.desc}</span>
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

      {/* Market journey plans */}
      <section className="relative py-16 lg:py-24 bg-[#0d0d12] border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/10 via-transparent to-dice-secondary/8" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Built for <span className="text-gradient-primary">field teams</span> too
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Market journey plans let field sales and service teams plan multi-stop visits, track reimbursements, and get approvals — all from their phone.
            </p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🗺️", title: "Journey Planning", desc: "Plan multi-stop field visits with optimized routes" },
              { icon: "📍", title: "GPS Mileage", desc: "Auto-track kilometers for accurate fuel reimbursement" },
              { icon: "📱", title: "Mobile-First", desc: "Submit expenses on the go from any Android or iOS device" },
              { icon: "⚡", title: "Instant Approvals", desc: "WhatsApp-based approvals for managers — no app needed" },
              { icon: "💳", title: "Corporate Wallet", desc: "Pre-loaded wallets for petty travel expenses" },
              { icon: "📊", title: "Analytics", desc: "Travel spend by team, region, and cost center" },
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
        title="Ready to upgrade your business travel?"
        description="Policy-compliant bookings, automatic expense reconciliation, and real savings — all in Dice."
        primaryLabel="Book a Demo"
        secondaryLabel="Talk to Sales"
      />
    </main>
  );
}
