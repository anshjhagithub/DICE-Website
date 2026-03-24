import type { Metadata } from "next";
import { ProductSubNav } from "@/components/shared/ProductSubNav";
import { ProductHeroSection } from "@/components/shared/ProductHeroSection";
import { ProductFeatureSection } from "@/components/shared/ProductFeatureSection";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";
import { ProductFAQ } from "@/components/shared/ProductFAQ";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Imprest Payments | Dice",
  description:
    "India's first UPI-powered expense platform. QR-based advance payments, virtual cards, and centralized wallets to eliminate paper-based petty cash handling.",
  openGraph: {
    title: "Imprest Payments | Dice",
    description: "Dice facilitates QR-based payments for petty expenses, reducing dependency on cash-in-hand.",
  },
};

const STATS = [
  { value: "India's", label: "1st UPI expense platform" },
  { value: "₹0", label: "cash handling required" },
  { value: "Real-time", label: "advance tracking" },
  { value: "All banks", label: "direct UPI integration" },
];

const FAQ_ITEMS = [
  {
    q: "What makes Dice the first UPI-powered expense platform in India?",
    a: "Dice pioneered QR-based advance disbursement for corporate employees in India. Instead of handing out cash, managers issue a digital advance that employees can spend anywhere UPI is accepted — with every transaction tracked, categorized, and auditable in real time.",
  },
  {
    q: "How does the QR-based payment work for petty cash?",
    a: "Employees request an advance through the Dice app. The admin approves and loads the advance into the employee's Dice wallet. The employee scans any merchant's UPI QR code to pay — just like any UPI app — but every spend is automatically logged, categorized, and mapped to the advance.",
  },
  {
    q: "What happens to unspent advance amounts?",
    a: "Unspent advance amounts are automatically reconciled when the advance period ends. Employees confirm the final expense report and any balance is returned to the company wallet. No cash collection needed.",
  },
  {
    q: "Does Dice issue virtual corporate cards?",
    a: "Yes. Dice issues virtual Rupay and Visa corporate cards linked directly to your company's bank account. Cards can be issued per employee or per department with configurable spend limits and category restrictions.",
  },
  {
    q: "How is this different from a standard corporate debit card?",
    a: "Unlike a physical debit card, Dice virtual cards have dynamic limits, can be instantly frozen, have category-level controls (e.g., no fuel/ATM), and every transaction is automatically tagged to a cost center, project, or expense category — with zero manual entry from the employee.",
  },
];

const FEATURES = [
  {
    badge: "UPI Powered",
    title: "QR-based advance payments for petty cash",
    description:
      "Replace envelopes of cash with digital advances. Employees get a Dice wallet loaded with their approved advance and scan any UPI QR code to spend — at canteen, toll, stationery shop, or anywhere across India.",
    bullets: [
      { text: "Works at any UPI-enabled merchant (60M+ in India)" },
      { text: "Every spend auto-categorized (food, travel, stationary, toll)" },
      { text: "Real-time manager alerts on every transaction" },
    ],
    imagePath: "/images/imprest/hero.jpg",
    imageAlt: "UPI QR imprest payment",
    placeholderLabel: "QR-based imprest payment interface",
    reverse: false,
    variant: "default" as const,
  },
  {
    badge: "Virtual Cards",
    title: "Instant virtual corporate cards",
    description:
      "Issue virtual Rupay/Visa corporate cards to any employee in seconds — no plastic, no courier. Set per-card limits, merchant category controls, and validity periods. Instantly freeze cards if misused.",
    bullets: [
      { text: "Instant issuance — active within 60 seconds" },
      { text: "Category-level merchant controls (no ATM, no fuel etc.)" },
      { text: "Configurable daily, weekly, and per-transaction limits" },
    ],
    imagePath: "/images/imprest/hero.jpg",
    imageAlt: "Virtual corporate card management",
    placeholderLabel: "Virtual card issuance dashboard",
    reverse: true,
    variant: "surface" as const,
  },
  {
    badge: "Centralized Wallets",
    title: "Centralized wallets — no paper cash ever",
    description:
      "Maintain a company-level wallet that feeds department wallets, which feed employee wallets. All in a clear hierarchy. Transfers are instant, trackable, and fully auditable — eliminating petty cash boxes entirely.",
    bullets: [
      { text: "Company → Department → Employee wallet hierarchy" },
      { text: "Instant intra-wallet transfers with full audit trail" },
      { text: "Advance recovery automated at period close" },
    ],
    imagePath: "/images/imprest/hero.jpg",
    imageAlt: "Centralized wallet hierarchy",
    placeholderLabel: "Centralized wallet management system",
    reverse: false,
    variant: "default" as const,
  },
  {
    badge: "Bank Integration",
    title: "Direct bank integration for real-time settlement",
    description:
      "Dice connects directly to your corporate bank accounts via APIs. Employee reimbursements are triggered automatically, bank-to-bank, the moment an expense is approved — no NEFT batches, no delays.",
    bullets: [
      { text: "Direct API integrations with 15+ leading Indian banks" },
      { text: "Instant reimbursement on approval — no batch processing" },
      { text: "Full ledger reconciliation with your bank statement" },
    ],
    imagePath: "/images/imprest/hero.jpg",
    imageAlt: "Bank integration for settlements",
    placeholderLabel: "Bank integration and settlement dashboard",
    reverse: true,
    variant: "surface" as const,
  },
];

const SPEND_CATEGORIES = [
  { icon: "🍽️", label: "Food", color: "from-orange-400/20 to-orange-600/20" },
  { icon: "✍️", label: "Stationary", color: "from-blue-400/20 to-blue-600/20" },
  { icon: "🚗", label: "Toll & Fuel", color: "from-green-400/20 to-green-600/20" },
  { icon: "🛒", label: "Supplies", color: "from-purple-400/20 to-purple-600/20" },
  { icon: "🏥", label: "Medical", color: "from-red-400/20 to-red-600/20" },
  { icon: "📦", label: "Courier", color: "from-yellow-400/20 to-yellow-600/20" },
  { icon: "🔧", label: "Repairs", color: "from-gray-400/20 to-gray-600/20" },
  { icon: "🎉", label: "Events", color: "from-pink-400/20 to-pink-600/20" },
];

export default function ImprestPaymentsProductPage() {
  return (
    <main className="relative min-h-screen">
      <ProductSubNav />
      <ProductHeroSection
        badge="Imprest Payments"
        title="India's first UPI"
        titleHighlight="expense platform"
        description="Dice facilitates QR-based payments for petty expenses incurred by users, reducing dependency on cash-in-hand. Virtual cards, centralized wallets, and real-time bank integration."
        primaryCta={{ label: "Book a Demo", href: "/contact" }}
        secondaryCta={{ label: "See how it works", href: "#features" }}
        stats={[
          { value: "₹0", label: "cash handling" },
          { value: "60M+", label: "UPI merchants covered" },
          { value: "Real-time", label: "spend visibility" },
        ]}
        imagePath="/images/imprest/hero.jpg"
        imageAlt="Dice imprest payments QR interface"
        placeholderLabel="UPI-based imprest payment platform"
      />

      <ProductStatsBar stats={STATS} />

      {/* Spend categories */}
      <section className="py-12 lg:py-16 bg-section-white border-b border-dice-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-dice-black">Every petty expense — tracked automatically</h2>
            <p className="mt-3 text-dice-muted">AI auto-categorizes every spend. No manual tagging needed.</p>
          </AnimateInView>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {SPEND_CATEGORIES.map((c) => (
              <AnimateInView key={c.label} animation="fade-up">
                <div className={`flex flex-col items-center gap-2 p-3 rounded-xl bg-gradient-to-br ${c.color} border border-white/60 hover:shadow-md transition-all group`}>
                  <span className="text-2xl group-hover:scale-110 transition-transform">{c.icon}</span>
                  <span className="text-dice-black text-xs font-medium text-center">{c.label}</span>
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

      {/* How it works */}
      <section className="relative py-16 lg:py-24 bg-[#0d0d12] border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/10 via-transparent to-dice-secondary/8" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              How it <span className="text-gradient-primary">works</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg">
              Three steps to eliminate petty cash forever.
            </p>
          </AnimateInView>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Request an Advance",
                desc: "Employee requests a petty cash advance via the Dice app with purpose, amount, and duration.",
              },
              {
                step: "02",
                title: "Approved & Loaded",
                desc: "Manager approves with one tap. The advance is instantly loaded into the employee's Dice wallet.",
              },
              {
                step: "03",
                title: "Scan, Spend, Done",
                desc: "Employee scans any UPI QR code to pay. All spends are auto-logged, categorized, and reconciled.",
              },
            ].map((step) => (
              <AnimateInView key={step.step} animation="fade-up">
                <div className="relative rounded-2xl p-8 bg-white/5 border border-white/10 hover:bg-white/8 transition-all">
                  <div className="font-display font-bold text-5xl text-dice-primary/30 mb-4">{step.step}</div>
                  <h3 className="font-semibold text-white text-lg mb-3">{step.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      <ProductFAQ items={FAQ_ITEMS} />
      <SectionCTA
        title="Eliminate petty cash. Go digital today."
        description="India's first UPI-powered expense platform — built for enterprises that want real-time visibility over every rupee."
        primaryLabel="Book a Demo"
        secondaryLabel="Talk to Sales"
      />
    </main>
  );
}
