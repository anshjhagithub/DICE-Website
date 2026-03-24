import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { Button } from "@/components/ui/Button";
import { ExpenseFeatureBlock } from "@/components/products/expense/ExpenseFeatureBlock";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";
import { ProductSubNav } from "@/components/shared/ProductSubNav";
import { ProductFAQ } from "@/components/shared/ProductFAQ";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";

export const metadata: Metadata = {
  title: "Procurement & P2P",
  description:
    "Unified procurement cycles — P2P automation for direct, indirect, and maverick spend. Vendor portals, e-negotiation, 3-way match, contract lifecycle.",
};

const FEATURES = [
  "Request-to-intake with consolidated view",
  "Vendor portals & single source of truth",
  "E-negotiation & reverse/forward auctions",
  "Digital catalogs & vendor marketplaces",
  "Automated 3-way and 4-way matching",
  "Contract lifecycle & payout compliance",
];

const PROCUREMENT_STATS = [
  { value: "70%", label: "reduction in cycle time" },
  { value: "95%", label: "accuracy in supplier scoring" },
  { value: "60%", label: "reduction in manual work" },
  { value: "3×", label: "faster vendor onboarding" },
];

const PROCUREMENT_FAQ = [
  { q: "What types of procurement does Dice handle?", a: "Dice covers direct procurement (raw materials, goods for production), indirect procurement (IT, facilities, services), and maverick spend control — with unified P2P workflows for all categories." },
  { q: "How does e-negotiation work?", a: "Dice's e-negotiation module lets you run reverse auctions and sealed bid events. Invite qualified vendors, set evaluation criteria, and let the system rank bids — with full audit trails for every negotiation round." },
  { q: "Can Dice integrate with our existing ERP?", a: "Yes. Dice integrates natively with SAP, Oracle, Microsoft Dynamics, and other ERPs via REST APIs and event webhooks. POs, GRNs, and invoices sync bidirectionally." },
  { q: "How is vendor risk managed?", a: "Dice's vendor portal includes onboarding workflows with document verification, ongoing compliance scoring, delivery performance tracking, and automated re-validation alerts." },
];

export default function ProcurementProductPage() {
  return (
    <main className="relative min-h-screen">
      <ProductSubNav />
      <div className="relative z-10">
        <PageHero
          title="Procurement & Procure-to-Pay"
          description="Cutting-edge procurement automation — request-to-order, vendor ecosystem, e-negotiation, and contract management."
          ctaLabel="Book a Demo"
          ctaHref="/contact"
          variant="light"
        />
        
        {/* Procurement Hero Section */}
        <section className="relative py-16 lg:py-24 bg-gradient-to-br from-section-light via-section-slate to-section-white border-y border-dice-border">
          <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/5 via-transparent to-dice-secondary/5 animate-gradient-drift" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
              <AnimateInView animation="fade-left" className="relative w-full">
                <div className="aspect-video min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-dice-border shadow-card expense-ken-burns bg-white">
                  <ExpenseMedia
                    imagePath="/images/procurement/hero.jpg"
                    alt="Procurement dashboard"
                    placeholderLabel="Procurement dashboard interface"
                  />
                </div>
              </AnimateInView>
              <AnimateInView animation="fade-right">
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-dice-black">
                  Streamline your entire procurement cycle
                </h2>
                <p className="mt-6 text-dice-muted text-lg leading-relaxed">
                  From request to payment, Dice automates every step of your procurement process. 
                  Reduce cycle times by up to 70% while maintaining complete control and compliance.
                </p>
                <div className="mt-8 space-y-3">
                  {FEATURES.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-dice-primary rounded-full" />
                      <span className="text-dice-muted">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <Button href="/contact" variant="primary">Get Started</Button>
                </div>
              </AnimateInView>
            </div>
          </div>
        </section>

        {/* Request-to-Order Automation */}
        <ExpenseFeatureBlock
          title="Request-to-order automation"
          description="Streamline procurement from request to approval with intelligent workflows. Employees submit requests, managers approve, and purchases are automatically routed to the right vendors."
          imagePath="/images/procurement/request-to-order.jpg"
          imageAlt="Request to order workflow"
          placeholderLabel="Request to order automation"
          reverse={false}
          variant="default"
          badge="Workflow Automation"
        />

        {/* Vendor Management */}
        <ExpenseFeatureBlock
          title="Vendor ecosystem management"
          description="Centralize all vendor interactions in one platform. From onboarding to performance tracking, manage your entire supplier network with real-time insights and automated compliance checks."
          imagePath="/images/procurement/vendor-management.jpg"
          imageAlt="Vendor management dashboard"
          placeholderLabel="Vendor ecosystem management"
          reverse={true}
          variant="surface"
        />

        {/* E-Negotiation & Auctions */}
        <ExpenseFeatureBlock
          title="E-negotiation & smart auctions"
          description="Drive better pricing through automated reverse auctions and e-negotiation. Set parameters, invite suppliers, and let the system optimize your savings while maintaining quality standards."
          imagePath="/images/procurement/e-negotiation.jpg"
          imageAlt="E-negotiation interface"
          placeholderLabel="E-negotiation and auctions"
          reverse={false}
          variant="default"
          badge="Cost Optimization"
        />

        {/* Digital Catalogs */}
        <ExpenseFeatureBlock
          title="Digital catalogs & marketplaces"
          description="Create curated digital catalogs for approved suppliers. Employees can browse pre-negotiated items, reducing maverick spend while improving user experience and compliance."
          imagePath="/images/procurement/digital-catalogs.jpg"
          imageAlt="Digital catalog interface"
          placeholderLabel="Digital catalogs and marketplaces"
          reverse={true}
          variant="surface"
        />

        {/* 3-Way & 4-Way Matching */}
        <ExpenseFeatureBlock
          title="Automated invoice matching"
          description="Eliminate manual reconciliation with intelligent 3-way and 4-way matching. Automatically match purchase orders, goods receipts, invoices, and contracts for faster processing and reduced errors."
          imagePath="/images/procurement/matching.jpg"
          imageAlt="Invoice matching automation"
          placeholderLabel="Automated invoice matching"
          reverse={false}
          variant="default"
          badge="Zero Errors"
        />

        {/* Contract Lifecycle */}
        <ExpenseFeatureBlock
          title="Contract lifecycle management"
          description="From creation to renewal, manage your entire contract portfolio. Track obligations, renewals, and compliance with automated alerts and analytics to optimize your contractual relationships."
          imagePath="/images/procurement/contract-management.jpg"
          imageAlt="Contract management"
          placeholderLabel="Contract lifecycle management"
          reverse={true}
          variant="surface"
        />

        {/* Procurement Analytics */}
        <section className="relative py-16 lg:py-24 bg-gradient-to-br from-section-slate via-section-light to-section-white border-y border-dice-border">
          <div className="absolute inset-0 bg-gradient-to-br from-dice-accent/5 via-transparent to-dice-primary/5 animate-gradient-drift" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto mb-14">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-dice-black">
                Procurement <span className="text-gradient-primary">analytics</span> that drive decisions
              </h2>
              <p className="mt-6 text-dice-muted text-lg">
                Real-time insights into spend patterns, supplier performance, and process efficiency. 
                Make data-driven decisions that optimize your procurement strategy.
              </p>
            </AnimateInView>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Spend Analysis",
                  description: "Track and analyze spending across categories, departments, and suppliers",
                  metric: "70% faster",
                  subtext: "cycle time reduction"
                },
                {
                  title: "Supplier Performance",
                  description: "Monitor delivery times, quality scores, and compliance metrics",
                  metric: "95% accuracy",
                  subtext: "in supplier scoring"
                },
                {
                  title: "Process Efficiency",
                  description: "Identify bottlenecks and optimize procurement workflows",
                  metric: "60% reduction",
                  subtext: "in manual work"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 border border-dice-border shadow-card hover-lift">
                  <h3 className="font-semibold text-dice-black mb-2">{item.title}</h3>
                  <p className="text-dice-muted text-sm mb-4">{item.description}</p>
                  <div className="border-t border-dice-border pt-4">
                    <div className="text-2xl font-bold text-dice-primary">{item.metric}</div>
                    <div className="text-xs text-dice-muted">{item.subtext}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProductStatsBar stats={PROCUREMENT_STATS} />
        <ProductFAQ items={PROCUREMENT_FAQ} />
        <SectionCTA 
          title="Ready to transform your procurement process?"
          description="Join 500K+ employees and 150K+ vendors on India's most holistic spend platform."
          primaryLabel="Book a Demo"
          secondaryLabel="Talk to Sales"
        />
      </div>

    </main>
  );
}
