"use client";

import { AnimateInView } from "@/components/shared/AnimateInView";

const QUOTE = "Dice automated our manual expense reporting & reimbursements eliminating paperwork. Our large workforce submits reports and receives branch-specific reimbursements. The platform ensures policy compliance, identifies duplicate bills, and verifies fuel costs with GPS tracking — all in one place.";
const AUTHOR = "Maharshi Rituraj";
const ROLE = "Chaitanya";

export function ExpenseTestimonial() {
  return (
    <section className="relative py-20 lg:py-28 bg-section-warm backdrop-blur-md border-y border-dice-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateInView animation="scale-in" className="rounded-2xl p-8 lg:p-12 bg-white backdrop-blur-sm border border-dice-border shadow-card">
          <blockquote className="text-xl sm:text-2xl text-dice-black/90 leading-relaxed font-medium">
            &ldquo;{QUOTE}&rdquo;
          </blockquote>
          <footer className="mt-8 pt-6 border-t border-dice-border">
            <p className="font-display font-semibold text-dice-black">{AUTHOR}</p>
            <p className="text-dice-muted text-sm">{ROLE}</p>
          </footer>
        </AnimateInView>
      </div>
    </section>
  );
}
