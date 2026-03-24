"use client";

import { useState } from "react";
import { AnimateInView } from "@/components/shared/AnimateInView";

type FAQItem = { q: string; a: string };

type ProductFAQProps = {
  title?: string;
  items: FAQItem[];
};

export function ProductFAQ({ title = "Frequently asked questions", items }: ProductFAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-16 lg:py-24 bg-section-white border-y border-dice-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateInView animation="fade-up" className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-dice-black">{title}</h2>
        </AnimateInView>
        <div className="space-y-3">
          {items.map((item, i) => (
            <AnimateInView key={i} animation="fade-up" delay={i * 40}>
              <div className="rounded-xl border border-dice-border overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span className="font-semibold text-dice-black text-base leading-snug">{item.q}</span>
                  <span className={`shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${open === i ? "border-dice-primary bg-dice-primary text-white rotate-45" : "border-dice-border text-dice-muted"}`}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
                {open === i && (
                  <div className="px-6 pb-5">
                    <p className="text-dice-muted leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  );
}
