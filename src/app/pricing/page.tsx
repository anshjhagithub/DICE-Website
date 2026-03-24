import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Pricing | Dice",
  description:
    "Dice pricing — built for Indian enterprises. Modular, scalable, and priced for the Indian market. No hidden USD charges.",
};

const MODULES = [
  { name: "Expense Management", icon: "🧾", features: ["Multi-layer approvals", "AI OCR receipts", "GPS mileage", "Corporate cards", "Ledger visibility"] },
  { name: "Procurement & P2P", icon: "🏭", features: ["Request-to-order workflows", "Vendor portal", "E-negotiation", "3/4-way matching", "Contract lifecycle"] },
  { name: "Accounts Payable", icon: "📄", features: ["OCR invoice capture", "Scanner Room AI", "PayableGPT", "Maker-checker", "ERP sync"] },
  { name: "Travel Management", icon: "✈️", features: ["Flights, hotels, buses", "Policy compliance", "Travel desk", "Forex & Visa", "Expense reconciliation"] },
  { name: "Bill Payments", icon: "⚡", features: ["BBPS utilities", "Subscription management", "Auto-pay", "Multi-office", "Smart alerts"] },
  { name: "Imprest Payments", icon: "📱", features: ["QR/UPI advances", "Virtual cards", "Centralized wallets", "Bank integration", "Real-time tracking"] },
];

const INCLUDED = [
  { icon: "🔐", label: "SOC 2 Type II & ISO 27001" },
  { icon: "🇮🇳", label: "UPI, GST, BBPS built-in" },
  { icon: "🔗", label: "ERP & HRMS integrations" },
  { icon: "📊", label: "Custom reports & analytics" },
  { icon: "👥", label: "Dedicated success manager" },
  { icon: "📞", label: "24/7 enterprise support" },
  { icon: "🔄", label: "Unlimited API calls" },
  { icon: "🏢", label: "Multi-entity support" },
];

export default function PricingPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(255,92,0,0.09) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(123,47,255,0.07) 0%, transparent 60%)",
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#FF5C00] bg-[#FF5C00]/10 border border-[#FF5C00]/20 mb-6">
              Pricing
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              Transparent pricing,{" "}
              <span style={{ background: "linear-gradient(135deg, #FF5C00, #7B2FFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                built for India
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              Pricing is tailored to your company size, modules, and transaction volume. No USD lock-in — built for how Indian enterprises actually operate.
            </p>
          </AnimateInView>
        </div>
      </section>

      {/* Pricing card */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="scale-in">
            <div className="rounded-3xl overflow-hidden border border-black/[0.08] shadow-xl bg-white">
              {/* Top gradient band */}
              <div className="h-2 w-full" style={{ background: "linear-gradient(90deg, #FF5C00, #7B2FFF, #00C896)" }} />
              <div className="p-8 lg:p-12">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF5C00]/10 text-[#FF5C00] font-semibold text-sm mb-4">
                    💬 Custom Enterprise Pricing
                  </div>
                  <h2 className="font-display font-bold text-3xl lg:text-4xl text-[#0A0A0F] mb-3">
                    Get a quote for your enterprise
                  </h2>
                  <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
                    Pricing is based on active employees, transaction volume, and modules selected. Typically structured as an annual platform fee with usage tiers.
                  </p>
                </div>

                {/* What's always included */}
                <div className="rounded-2xl bg-[#F5F5F7] p-6 mb-8">
                  <h3 className="font-bold text-[#0A0A0F] mb-4 text-center">Always included in every plan</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {INCLUDED.map((item) => (
                      <div key={item.label} className="flex items-center gap-2 text-sm text-[#374151]">
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="block w-full text-center py-4 px-8 rounded-xl bg-[#FF5C00] text-white font-bold text-lg hover:bg-[#FF7A30] transition-colors shadow-lg shadow-orange-500/25"
                >
                  Get a custom quote →
                </Link>
                <p className="text-center text-[#6B7280] text-sm mt-4">
                  Usually responded to within 24 hours · Implementation support included
                </p>
              </div>
            </div>
          </AnimateInView>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">Pick the modules you need</h2>
            <p className="mt-4 text-[#6B7280]">Start with one, expand to all. Each module works standalone or as part of the unified platform.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((mod, i) => (
              <AnimateInView key={mod.name} animation="fade-up" delay={i * 60}>
                <div className="rounded-2xl p-6 bg-[#F5F5F7] border border-black/[0.06] hover:bg-white hover:shadow-md hover:border-[#FF5C00]/20 transition-all h-full">
                  <div className="text-3xl mb-3">{mod.icon}</div>
                  <h3 className="font-bold text-[#0A0A0F] text-lg mb-3">{mod.name}</h3>
                  <ul className="space-y-2">
                    {mod.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[#6B7280]">
                        <span className="text-[#FF5C00] font-bold">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style pricing info */}
      <section className="py-16 lg:py-24 bg-[#F5F5F7] border-y border-black/[0.06]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-[#0A0A0F]">Common questions</h2>
          </AnimateInView>
          <div className="space-y-4">
            {[
              { q: "How is pricing typically structured?", a: "Dice uses an annual platform fee model based on the number of active employees, transaction volume, and modules enabled. Volume discounts apply for larger enterprises." },
              { q: "Is there a minimum contract size?", a: "Dice is typically suited for companies with 100+ employees. We offer pilot arrangements for companies evaluating the platform." },
              { q: "Are implementation and onboarding included?", a: "Yes. All Dice plans include implementation support, data migration assistance, and dedicated onboarding for your finance team." },
              { q: "Can we start with one module and expand?", a: "Absolutely. Many customers start with Expense or AP and expand to the full spend platform over time. Pricing adjusts accordingly." },
            ].map((item, i) => (
              <AnimateInView key={i} animation="fade-up" delay={i * 40}>
                <div className="rounded-xl p-6 bg-white border border-black/[0.07] shadow-sm">
                  <h3 className="font-semibold text-[#0A0A0F] mb-2">{item.q}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{item.a}</p>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      <SectionCTA
        title="Ready to get a quote?"
        description="Talk to our team and get a proposal customised for your company size, modules, and volume."
        primaryLabel="Get a quote"
        secondaryLabel="Talk to Sales"
      />
    </main>
  );
}
