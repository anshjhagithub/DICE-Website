"use client";

import Link from "next/link";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";

export function ExpenseHero() {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-20 lg:pt-28 lg:pb-28 overflow-hidden bg-transparent">
      {/* Light gradient overlay – content readable, moving bg visible */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "linear-gradient(90deg, rgba(250,250,252,0.95) 0%, rgba(250,250,252,0.85) 50%, rgba(250,250,252,0.75) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none z-0" style={{ backgroundImage: "linear-gradient(rgba(10,10,15,0.04) 1px, transparent 1px)" }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center lg:grid-cols-[1fr_1.15fr]">
          <div>
            <AnimateInView animation="fade-up">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-dice-primary bg-dice-primary/20 border border-dice-primary/30 mb-6">
                Expense management
              </span>
            </AnimateInView>
            <AnimateInView animation="fade-up" delay={60}>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-dice-black">
                Frictionless <span className="text-gradient-primary">expenses</span>
              </h1>
            </AnimateInView>
            <AnimateInView animation="fade-up" delay={120} className="mt-6">
              <p className="text-lg sm:text-xl text-dice-muted max-w-xl leading-relaxed">
                End-to-end visibility, faster approvals, and real savings. Built for how Indian enterprises actually work.
              </p>
            </AnimateInView>
            <AnimateInView animation="fade-up" delay={180} className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-dice-primary text-white font-semibold shadow-lg">
                Get started
              </Link>
              <Link href="#how-it-works" className="btn-secondary inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-dice-border text-dice-black font-semibold hover:bg-dice-primary hover:text-white">
                Explore product
              </Link>
            </AnimateInView>
            <AnimateInView animation="fade-in" delay={260} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-dice-muted">
              <span className="font-medium text-dice-black">500K+ employees</span>
              <span>150K+ vendors</span>
              <span>$1.5B+ processed</span>
            </AnimateInView>
          </div>

          <AnimateInView animation="fade-right" delay={100} className="relative">
            <div className="relative w-full aspect-[4/3] min-h-[320px] sm:min-h-[380px] lg:min-h-[440px] lg:aspect-[16/10]">
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <ExpenseMedia
                  imagePath="/images/expense/hero.mp4"
                  videoPath="/images/expense/hero.mp4"
                  alt="Dice expense management"
                  placeholderLabel="Dice expense management hero"
                  autoPlay
                  className="w-full h-full"
                />
              </div>
            </div>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
