import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ProductStatsBar } from "@/components/shared/ProductStatsBar";

export const metadata: Metadata = {
  title: "About Dice | Corporate Spend Orchestration",
  description:
    "Dice is India's most holistic spend management platform. 500K+ employees, 150K+ vendors, $1.5B+ processed annually. Founded in Pune, built for enterprise.",
};

const TIMELINE = [
  { year: "2018", title: "Founded in Pune", desc: "Dice was founded with a mission to democratize spend management for Indian enterprises." },
  { year: "2020", title: "First 50,000 employees", desc: "Platform scaled to 50K employees across 10 enterprise customers including early adopter Bata." },
  { year: "2022", title: "India's first UPI expense platform", desc: "Launched QR-based imprest payments — replacing petty cash with digital-first UPI advances." },
  { year: "2023", title: "PayableGPT & Scanner Room", desc: "Launched AI-native Accounts Payable with conversational automation and email-to-ERP OCR pipeline." },
  { year: "2024", title: "500K+ employees on platform", desc: "Crossed 500,000 employees and 150,000 vendors. $1.5B+ in annual transaction volume." },
];

const STATS = [
  { value: "500K+", label: "employees on platform" },
  { value: "150K+", label: "vendors managed" },
  { value: "₹12,000 Cr+", label: "transactions processed" },
  { value: "100+", label: "team members in Pune" },
];

const VALUES = [
  { icon: "🔍", title: "Transparency", desc: "Every rupee is tracked, every action is auditable. We believe in radical financial transparency for enterprises." },
  { icon: "🇮🇳", title: "India-First", desc: "Built for GST, UPI, BBPS, and Indian enterprise reality — not a US product ported to India." },
  { icon: "🤝", title: "Customer Obsession", desc: "We measure success by our customers' success. Every feature comes from real enterprise pain." },
  { icon: "⚡", title: "Speed & Reliability", desc: "99.9% uptime SLA. Real-time processing. No batch delays." },
  { icon: "🔐", title: "Security", desc: "SOC 2 Type II, ISO 27001 certified. Bank-grade encryption on every transaction." },
  { icon: "🌱", title: "Innovation", desc: "PayableGPT, Scanner Room, UPI imprest — we pioneer what Indian enterprise finance looks like." },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#FAFAFC]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse 70% 55% at 50% 20%, rgba(255,92,0,0.08) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 60%, rgba(123,47,255,0.07) 0%, transparent 60%)",
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-4xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-[#FF5C00] bg-[#FF5C00]/10 border border-[#FF5C00]/20 mb-6">
              About Dice
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#0A0A0F]">
              We are{" "}
              <span style={{ background: "linear-gradient(135deg, #FF5C00, #7B2FFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Dice
              </span>
              .
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#6B7280] max-w-3xl mx-auto leading-relaxed">
              Dice is a modern corporate spending and consumption marketplace built on a unique UPI and Payments architecture. We integrate digital consumption APIs and B2B marketplaces with no-code approval workflows — enabling every employee spending scenario on a single platform.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold shadow-lg hover:bg-[#FF7A30] transition-colors">
                Get in touch
              </Link>
              <Link href="/customers" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-[#0A0A0F]/12 text-[#0A0A0F] font-semibold hover:border-[#FF5C00]/40 transition-colors">
                See customers
              </Link>
            </div>
          </AnimateInView>
        </div>
      </section>

      <ProductStatsBar stats={STATS} variant="gradient" />

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <AnimateInView animation="fade-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF5C00] mb-3 block">Our Vision</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F] mb-5">
                Democratizing spend management for India
              </h2>
              <p className="text-[#6B7280] text-lg leading-relaxed">
                We envision a world where every enterprise — from a 50-person NBFC to a 50,000-person conglomerate — has access to world-class spend controls. Not just large MNCs. Not just companies with SAP budgets.
              </p>
              <p className="text-[#6B7280] text-lg leading-relaxed mt-4">
                Dice is India's unified source of truth for corporate finance — housing state-of-the-art financial products and services from our platform partners.
              </p>
            </AnimateInView>
            <AnimateInView animation="fade-right">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7B2FFF] mb-3 block">Our Mission</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F] mb-5">
                One platform. Every rupee.
              </h2>
              <p className="text-[#6B7280] text-lg leading-relaxed">
                We simplify the spend management experience in complex enterprise setups through core foundations — no-code workflows, compliance rules, audit engine, integration studio, UPI-native architecture, and AI-powered automation.
              </p>
              <p className="text-[#6B7280] text-lg leading-relaxed mt-4">
                At Dice, we process over ₹12,000 Cr annually across expenses, procurement, AP, travel, and payments — all connected, all auditable, all India-ready.
              </p>
            </AnimateInView>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 lg:py-24 bg-[#F5F5F7] border-y border-black/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">Charting milestones</h2>
            <p className="mt-4 text-[#6B7280]">From Pune to India's most holistic spend platform.</p>
          </AnimateInView>
          <div className="relative">
            <div className="absolute left-[30px] lg:left-1/2 top-0 bottom-0 w-px bg-black/10 -translate-x-1/2" />
            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <AnimateInView key={item.year} animation="fade-up" delay={i * 60}>
                  <div className={`flex gap-8 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"} hidden lg:block`}>
                      {i % 2 !== 0 && (
                        <div className="rounded-2xl p-6 bg-white border border-black/[0.07] shadow-sm">
                          <h3 className="font-display font-bold text-[#0A0A0F] text-lg">{item.title}</h3>
                          <p className="text-[#6B7280] mt-2 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      )}
                    </div>
                    <div className="relative flex items-start lg:items-center">
                      <div className="w-16 h-8 flex items-center justify-center bg-[#FF5C00] rounded-full text-white font-bold text-xs shrink-0 z-10">
                        {item.year}
                      </div>
                    </div>
                    <div className={`flex-1 ${i % 2 === 0 ? "" : "hidden lg:block"}`}>
                      {i % 2 === 0 && (
                        <div className="rounded-2xl p-6 bg-white border border-black/[0.07] shadow-sm">
                          <h3 className="font-display font-bold text-[#0A0A0F] text-lg">{item.title}</h3>
                          <p className="text-[#6B7280] mt-2 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </AnimateInView>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">What drives us</h2>
            <p className="mt-4 text-[#6B7280]">The principles behind every product decision we make.</p>
          </AnimateInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <AnimateInView key={v.title} animation="fade-up" delay={i * 50}>
                <div className="rounded-2xl p-6 bg-[#F5F5F7] border border-black/[0.06] hover:bg-white hover:shadow-md hover:border-[#FF5C00]/20 transition-all">
                  <div className="text-3xl mb-4">{v.icon}</div>
                  <h3 className="font-bold text-[#0A0A0F] text-lg mb-2">{v.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{v.desc}</p>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Investors note */}
      <section className="relative py-16 lg:py-20 bg-[#0d0d12] border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF5C00]/10 via-transparent to-[#7B2FFF]/8" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <AnimateInView animation="fade-up">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-5">Backed by leading investors</h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
              Dice is trusted and backed by investors who believe in India's enterprise fintech story. We are grateful for the partnerships that enable us to keep building.
            </p>
            <Link href="/contact" className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold hover:bg-[#FF7A30] transition-colors">
              Partner with us
            </Link>
          </AnimateInView>
        </div>
      </section>

      <SectionCTA
        title="Ready to join 500K+ employees on Dice?"
        description="One platform for every rupee your enterprise spends."
        primaryLabel="Get in touch"
        secondaryLabel="See customers"
        secondaryHref="/customers"
      />
    </main>
  );
}
