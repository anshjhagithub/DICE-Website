"use client";

import Link from "next/link";
import { AnimateInView } from "@/components/shared/AnimateInView";

export function ExpenseCTA() {
  return (
    <section className="relative py-20 lg:py-28 bg-section-white backdrop-blur-md border-y border-dice-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateInView animation="scale-in" className="rounded-3xl bg-gradient-to-br from-dice-primary via-dice-primary to-dice-secondary text-white text-center py-16 lg:py-20 px-6 shadow-hero hover:shadow-glow-primary transition-shadow duration-300 relative overflow-hidden border border-dice-border">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Sit back and sip tea. Let Dice handle it all.
          </h2>
          <p className="mt-4 text-white/90 text-lg max-w-xl mx-auto">
            Join 500K+ employees and 150K+ vendors on India&apos;s most holistic spend platform.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white text-dice-primary font-semibold hover:bg-white/95 transition-colors shadow-lg">
              Get started
            </Link>
            <Link href="/contact?talk=sales" className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-dice-border text-dice-black font-semibold hover:bg-dice-primary hover:text-white transition-colors">
              Talk to sales
            </Link>
          </div>
        </AnimateInView>
      </div>
    </section>
  );
}
