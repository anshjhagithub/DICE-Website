"use client";

import Link from "next/link";
import { AnimateInView } from "@/components/shared/AnimateInView";

type SectionCTAProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
};

const DEFAULT_TITLE = "Ready to take control of every rupee?";
const DEFAULT_DESC = "Join 500K+ employees and 150K+ vendors on India's most holistic spend platform.";
const DEFAULT_PRIMARY = "Get a Demo";
const DEFAULT_SECONDARY = "Talk to Sales";

export function SectionCTA({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESC,
  primaryLabel = DEFAULT_PRIMARY,
  primaryHref = "/contact",
  secondaryLabel = DEFAULT_SECONDARY,
  secondaryHref = "/contact?talk=sales",
  className = "",
}: SectionCTAProps) {
  return (
    <section className={`py-16 lg:py-24 bg-section-white ${className}`}>
      <AnimateInView animation="scale-in" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative py-14 lg:py-18 rounded-3xl bg-gradient-to-br from-dice-primary via-[#E55A00] to-dice-secondary text-white overflow-hidden group hover:shadow-glow-primary transition-shadow duration-300">
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
          <h2 className="relative font-display font-bold text-2xl sm:text-3xl lg:text-4xl">{title}</h2>
          <p className="relative mt-3 text-white/90 text-lg max-w-xl mx-auto">{description}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <Link href={primaryHref} className="btn-primary inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white text-dice-primary font-semibold shadow-lg">
              {primaryLabel}
            </Link>
            <Link href={secondaryHref} className="btn-secondary inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-dice-border text-dice-black font-semibold hover:bg-dice-primary hover:text-white">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </AnimateInView>
    </section>
  );
}
