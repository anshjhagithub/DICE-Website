"use client";

import Link from "next/link";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";

export function ExpenseCorporateCards() {
  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-br from-section-light via-section-slate to-section-white backdrop-blur-md border-y border-dice-border">
      <div className="absolute inset-0 bg-gradient-to-br from-dice-accent/3 via-transparent to-dice-primary/3 animate-gradient-drift" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-dice-accent/5 rounded-full blur-3xl animate-float-blob" style={{ animationDelay: "-3s" }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.25fr] gap-14 lg:gap-20 items-center">
          <AnimateInView animation="fade-left">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dice-black">
              Corporate cards for all spends
            </h2>
            <p className="mt-6 text-dice-muted text-lg leading-relaxed">
              Simplified transactions with Dice&apos;s integrated corporate cards. Enjoy cashback for merchant payments and boost employee experience.
            </p>
            <p className="mt-6 font-display font-semibold text-dice-black text-xl">
              Dice Card
            </p>
            <Link href="/contact" className="btn-primary mt-8 inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-dice-primary text-white font-semibold hover:bg-[var(--dice-primary-hover)] transition-colors shadow-lg">
              Get started
            </Link>
          </AnimateInView>
          <AnimateInView animation="fade-right" className="relative w-full aspect-video min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl">
            <ExpenseMedia
              imagePath="/images/expense/corporate-cards.jpg"
              videoPath="/images/expense/corporate-cards.mp4"
              alt="Dice corporate cards"
              placeholderLabel="/images/expense/corporate-cards.jpg or .mp4"
              className="w-full h-full"
            />
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
