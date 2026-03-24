"use client";

import { AnimateInView } from "@/components/shared/AnimateInView";
import { StaggerInView } from "@/components/shared/StaggerInView";

const PROBLEMS = [
  { icon: "🔴", title: "Manual expense reports", desc: "Taking 45+ days to audit" },
  { icon: "🔴", title: "No real-time visibility", desc: "Into company spend" },
  { icon: "🔴", title: "GST non-compliance", desc: "Costing you money" },
  { icon: "🔴", title: "Vendor payments delayed", desc: "Relationships strained" },
  { icon: "🔴", title: "Procurement on WhatsApp", desc: "No audit trail" },
  { icon: "🔴", title: "Finance, HR, Ops fragmented", desc: "Different tools, no single view" },
];

export function ProblemSection() {
  return (
    <section className="relative py-20 lg:py-28 bg-section-dark border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
            Your finance team is drowning in spreadsheets. <span className="text-gradient-primary">That ends today.</span>
          </h2>
        </AnimateInView>
        <StaggerInView className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEMS.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl p-6 flex gap-4 bg-white/5 border border-white/10 hover:border-dice-primary/40 hover:shadow-glow-lg hover-lift transition-all duration-300"
            >
              <span className="text-2xl">{p.icon}</span>
              <div>
                <h3 className="font-display font-semibold text-white group-hover:text-dice-primary transition-colors">{p.title}</h3>
                <p className="text-white/60 text-sm mt-1">{p.desc}</p>
              </div>
            </div>
          ))}
        </StaggerInView>
        <div className="flex justify-center mt-12">
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/50 text-sm">The solution</span>
            <svg className="w-8 h-8 text-dice-primary animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
