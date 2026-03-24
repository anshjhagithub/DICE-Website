"use client";

import Link from "next/link";
import React from "react";
import { ArrowRight } from "lucide-react";

type DiceHeroProps = {
  badgeText?: string;
  badgeHref?: string;
};

function DashboardPreview() {
  return (
    <div className="relative w-full max-w-5xl">
      <div
        className="absolute left-1/2 -translate-x-1/2 -top-20 w-[92%] pointer-events-none"
        aria-hidden="true"
      >
        <div className="h-64 rounded-[48px] blur-3xl opacity-70 bg-[radial-gradient(circle_at_30%_30%,rgba(255,92,0,0.55),transparent_55%),radial-gradient(circle_at_70%_65%,rgba(123,47,255,0.45),transparent_55%),radial-gradient(circle_at_55%_35%,rgba(0,200,150,0.35),transparent_55%)]" />
      </div>

      <div className="relative rounded-2xl border border-dice-border bg-white/5 backdrop-blur-xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-dice-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-dice-border" />
            <div className="w-2.5 h-2.5 rounded-full bg-dice-border/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-dice-border/50" />
          </div>
          <div className="text-xs text-dice-muted font-mono">dice.tech / dashboard</div>
        </div>

        <div className="p-6 lg:p-8">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-7 space-y-4">
              <div className="rounded-xl border border-dice-border bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-dice-black">Spend visibility</div>
                  <div className="text-xs text-dice-muted">This month</div>
                </div>
                <div className="mt-3 h-20 rounded-lg bg-[linear-gradient(90deg,rgba(255,92,0,0.25),rgba(123,47,255,0.18),rgba(0,200,150,0.18))]" />
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {[
                    ["Approvals", "2.4k"],
                    ["Vendors", "1.1k"],
                    ["SLA", "99.2%"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-lg border border-dice-border bg-white px-3 py-2"
                    >
                      <div className="text-[11px] text-dice-muted">{k}</div>
                      <div className="text-sm text-dice-black font-semibold">{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-dice-border bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-dice-black">Workflow health</div>
                  <div className="text-xs text-dice-muted">Realtime</div>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    ["Expense approvals", 78],
                    ["Invoice OCR", 64],
                    ["3-way match", 52],
                  ].map(([label, pct]) => (
                    <div key={label as string} className="flex items-center gap-3">
                      <div className="w-32 text-[11px] text-dice-muted">{label as string}</div>
                      <div className="flex-1 h-2 rounded-full bg-dice-border overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-teal-400 via-blue-500 to-fuchsia-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="w-10 text-right text-[11px] text-dice-muted font-mono">
                        {pct as number}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-dice-border bg-white p-4">
                <div className="text-sm font-semibold text-dice-black">Live queue</div>
                <div className="mt-3 space-y-2">
                  {[
                    ["Mileage claim", "Pending"],
                    ["Vendor invoice", "Review"],
                    ["Policy exception", "Approve"],
                    ["Utility payment", "Schedule"],
                  ].map(([title, status]) => (
                    <div
                      key={title}
                      className="rounded-lg border border-dice-border bg-white px-3 py-2 flex items-center justify-between"
                    >
                      <div className="text-[12px] text-dice-black/80">{title}</div>
                      <div className="text-[10px] px-2 py-0.5 rounded-full border border-dice-border bg-white text-dice-muted">
                        {status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-dice-border bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-dice-black">Compliance</div>
                  <div className="text-xs text-dice-muted">SOC2 · ISO</div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {[
                    ["Maker-checker", "On"],
                    ["Audit trails", "On"],
                    ["GST-ready", "On"],
                    ["UPI rails", "On"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-lg border border-dice-border bg-white px-3 py-2"
                    >
                      <div className="text-[11px] text-dice-muted">{k}</div>
                      <div className="text-sm text-dice-black font-semibold">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-dice-muted">
            Optional: add a real hero video at <span className="font-mono">/public/videos/hero-demo.mp4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DiceHeroTemplate({
  badgeText = "New: Unified spend visibility for Indian enterprises",
  badgeHref = "/products/expense",
}: DiceHeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-start px-4 sm:px-6 py-20 md:py-24 overflow-hidden bg-vibrant-dark">
      <div className="absolute inset-0 bg-vibrant-hero opacity-95" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center text-center z-10">
        <aside className="mb-8 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm max-w-full">
          <span className="text-xs text-center whitespace-nowrap text-white/70">
            {badgeText}
          </span>
          <Link
            href={badgeHref}
            className="flex items-center gap-1 text-xs text-white/70 hover:text-white transition-all active:scale-95 whitespace-nowrap"
            aria-label="Read more"
          >
            Read more
            <ArrowRight size={12} />
          </Link>
        </aside>

        <h1
          className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight max-w-4xl px-2"
          style={{
            background:
              "linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.62))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.05em",
          }}
        >
          Control every rupee.
          <br />
          One Dice platform.
        </h1>

        <p className="mt-6 text-sm md:text-base text-white/70 max-w-2xl px-2">
          Expenses, procurement, accounts payable, travel, and payments—unified for Indian
          enterprise workflows with compliance and audit trails built in.
        </p>

        <div className="flex items-center gap-4 relative z-10 mt-10 mb-14 flex-wrap justify-center">
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center justify-center h-12 px-8 rounded-xl bg-dice-primary text-white font-semibold hover:bg-[var(--dice-primary-hover)] shadow-lg hover:shadow-glow-primary"
            aria-label="Book a demo"
          >
            Book a Demo
          </Link>
          <Link
            href="#platform"
            className="btn-secondary inline-flex items-center justify-center h-12 px-8 rounded-xl border border-white/25 text-white/90 font-semibold hover:border-white"
            aria-label="See platform"
          >
            See the platform
          </Link>
        </div>

        <DashboardPreview />
      </div>
    </section>
  );
}

export default DiceHeroTemplate;

