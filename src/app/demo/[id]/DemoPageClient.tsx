"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Copy, ArrowRight, Sparkles } from "lucide-react";
import { AnimateInView } from "@/components/shared/AnimateInView";

interface DemoData {
  id: string;
  name: string;
  company: string;
  industry: string;
  createdAt: string;
  headline: string;
  summary: string;
  recommendedProducts: {
    name: string;
    relevance: string;
    reason: string;
    impact: string;
    icon: string;
  }[];
  impactMetrics: {
    metric: string;
    before: string;
    after: string;
    improvement: string;
  }[];
  implementationPlan: {
    phase: string;
    weeks: string;
    description: string;
    modules: string[];
  }[];
  roiEstimate: {
    annualSavings: string;
    paybackPeriod: string;
    efficiencyGain: string;
  };
}

export function DemoPageClient({ data, id }: { data: DemoData; id: string }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/demo/${id}` : `/demo/${id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#FAFAFC]">
      {/* ── Hero ──────────────────────────────── */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 15%, rgba(255,92,0,0.10) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(123,47,255,0.08) 0%, transparent 60%)" }} />
          <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(circle, #0A0A0F 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF5C00]/10 border border-[#FF5C00]/20 mb-6">
              <Sparkles className="w-4 h-4 text-[#FF5C00]" />
              <span className="text-sm font-semibold text-[#FF5C00]">AI-Generated Report for {data.company}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#0A0A0F]">
              {data.headline || `How Dice Will Transform ${data.company}`}
            </h1>

            <p className="mt-6 text-lg text-[#6B7280] max-w-3xl mx-auto leading-relaxed">
              {data.summary}
            </p>

            {/* Share bar */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5C00] text-white font-semibold shadow-lg hover:bg-[#FF7A30] transition-colors">
                Book a Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border-2 border-black/10 text-[#0A0A0F] font-semibold hover:border-[#FF5C00]/40 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#00C896]" /> : <Copy className="w-4 h-4" />}
                {copied ? "Link copied!" : "Share report"}
              </button>
            </div>

            <div className="mt-4 text-center">
              <p className="text-xs text-[#9CA3AF]">
                Prepared for {data.name} · {data.industry} · {new Date(data.createdAt).toLocaleDateString()}
              </p>
            </div>
          </AnimateInView>
        </div>
      </section>

      {/* ── Recommended Products ──────────────── */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">
              Recommended for {data.company}
            </h2>
            <p className="mt-4 text-[#6B7280]">Products selected based on your industry and operational profile.</p>
          </AnimateInView>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(data.recommendedProducts || []).map((product, i) => (
              <AnimateInView key={i} animation="fade-up" delay={i * 60}>
                <div className="group rounded-2xl p-6 bg-[#F5F5F7] border border-black/[0.06] hover:bg-white hover:shadow-lg hover:border-[#FF5C00]/20 transition-all h-full flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{product.icon}</span>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      product.relevance === "HIGH"
                        ? "bg-[#FF5C00]/15 text-[#FF5C00]"
                        : "bg-[#7B2FFF]/15 text-[#7B2FFF]"
                    }`}>
                      {product.relevance}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#0A0A0F] text-lg mb-2">{product.name}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed flex-1">{product.reason}</p>
                  <div className="mt-4 pt-3 border-t border-black/[0.06]">
                    <p className="text-[#FF5C00] text-sm font-semibold flex items-center gap-1.5">
                      ⚡ {product.impact}
                    </p>
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* ── Impact Metrics ────────────────────── */}
      <section className="py-16 lg:py-24 bg-[#0d0d12] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,92,0,0.08) 0%, transparent 60%)" }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Projected Impact for {data.company}
            </h2>
            <p className="mt-4 text-white/50">Based on {data.industry} industry benchmarks and Dice platform data.</p>
          </AnimateInView>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(data.impactMetrics || []).map((metric, i) => (
              <AnimateInView key={i} animation="fade-up" delay={i * 80}>
                <div className="rounded-2xl p-6 bg-white/5 border border-white/10 text-center hover:bg-white/8 transition-all">
                  <h3 className="text-white/70 text-sm mb-3 font-medium">{metric.metric}</h3>
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <span className="text-white/40 line-through text-sm">{metric.before}</span>
                    <ArrowRight className="w-4 h-4 text-[#FF5C00]" />
                    <span className="text-white font-bold text-lg">{metric.after}</span>
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#00C896]/15 text-[#00C896] text-xs font-bold">
                    {metric.improvement}
                  </span>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* ── Implementation Roadmap ────────────── */}
      <section className="py-16 lg:py-24 bg-[#F5F5F7] border-y border-black/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateInView animation="fade-up" className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A0A0F]">
              Implementation Roadmap
            </h2>
            <p className="mt-4 text-[#6B7280]">A phased approach to getting {data.company} live on Dice.</p>
          </AnimateInView>

          <div className="space-y-6">
            {(data.implementationPlan || []).map((phase, i) => (
              <AnimateInView key={i} animation="fade-up" delay={i * 80}>
                <div className="rounded-2xl p-6 bg-white border border-black/[0.07] shadow-sm hover:shadow-md transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0" style={{ background: `linear-gradient(135deg, ${i === 0 ? "#FF5C00" : i === 1 ? "#7B2FFF" : "#00C896"}, ${i === 0 ? "#FF7A30" : i === 1 ? "#9B5FFF" : "#00E0AA"})` }}>
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#0A0A0F] text-lg">{phase.phase}</h3>
                        <span className="text-[#6B7280] text-sm">{phase.weeks}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[#6B7280] text-sm leading-relaxed mb-3">{phase.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {(phase.modules || []).map((mod) => (
                      <span key={mod} className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FF5C00]/10 text-[#FF5C00]">{mod}</span>
                    ))}
                  </div>
                </div>
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROI Estimate ──────────────────────── */}
      {data.roiEstimate && (
        <section className="py-16 lg:py-20 bg-white border-y border-black/[0.07]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateInView animation="fade-up">
              <div className="rounded-2xl overflow-hidden">
                <div className="h-2 w-full" style={{ background: "linear-gradient(90deg, #FF5C00, #7B2FFF, #00C896)" }} />
                <div className="p-8 lg:p-10 bg-[#F5F5F7] border border-black/[0.06] border-t-0 rounded-b-2xl">
                  <div className="text-center mb-8">
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A0A0F]">ROI Estimate for {data.company}</h2>
                    <p className="text-[#6B7280] text-sm mt-2">Based on Dice customer benchmarks in {data.industry}</p>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="font-display font-bold text-3xl text-[#FF5C00]">{data.roiEstimate.annualSavings}</div>
                      <div className="text-[#6B7280] text-sm mt-1">Annual savings</div>
                    </div>
                    <div>
                      <div className="font-display font-bold text-3xl text-[#7B2FFF]">{data.roiEstimate.paybackPeriod}</div>
                      <div className="text-[#6B7280] text-sm mt-1">Payback period</div>
                    </div>
                    <div>
                      <div className="font-display font-bold text-3xl text-[#00C896]">{data.roiEstimate.efficiencyGain}</div>
                      <div className="text-[#6B7280] text-sm mt-1">Efficiency gain</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateInView>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────── */}
      <section className="relative py-16 lg:py-24 bg-[#0d0d12] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF5C00]/12 via-transparent to-[#7B2FFF]/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <AnimateInView animation="fade-up">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
              Ready to make this real, {data.name}?
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
              This report was generated by Dice AI. Book a live demo to see exactly how these numbers apply to {data.company}.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF5C00] text-white font-bold text-lg shadow-lg shadow-orange-500/30 hover:bg-[#FF7A30] transition-colors">
                Book a Demo <ArrowRight className="w-5 h-5" />
              </Link>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border-2 border-white/20 text-white font-semibold hover:border-[#FF5C00]/50 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#00C896]" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Share this report"}
              </button>
            </div>
            <p className="text-white/30 text-xs mt-6">
              Shareable link: {shareUrl}
            </p>
          </AnimateInView>
        </div>
      </section>
    </main>
  );
}
