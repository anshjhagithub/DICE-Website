"use client";

import Link from "next/link";
import { AnimateInView } from "@/components/shared/AnimateInView";

type PageHeroProps = {
  title: string;
  description?: string;
  /** Optional pill/badge above title (e.g. "2,000+ 5 star reviews") */
  badge?: string;
  /** Primary CTA */
  ctaLabel?: string;
  ctaHref?: string;
  /** Secondary CTA (e.g. "Explore product") */
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  /** "dark" = vibrant gradient hero like Ramp/Brex; "light" = white/section background */
  variant?: "light" | "dark";
  className?: string;
};

export function PageHero({
  title,
  description,
  badge,
  ctaLabel,
  ctaHref = "/contact",
  secondaryCtaLabel,
  secondaryCtaHref,
  variant = "light",
  className = "",
}: PageHeroProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={
        isDark
          ? `relative py-20 lg:py-28 overflow-hidden bg-vibrant-dark pt-28 lg:pt-32 ${className}`
          : `relative py-16 lg:py-24 bg-section-white pt-28 lg:pt-32 ${className}`
      }
    >
      {isDark && (
        <>
          <div className="absolute inset-0 bg-vibrant-hero opacity-95" />
          <div className="absolute inset-0 bg-grid opacity-20" />
        </>
      )}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {badge && (
          <AnimateInView animation="fade-in">
            <span
              className={
                isDark
                  ? "inline-block px-4 py-1.5 rounded-full text-sm font-medium text-white/80 bg-white/10 border border-white/20"
                  : "inline-block px-4 py-1.5 rounded-full text-sm font-medium text-dice-muted bg-dice-bg border border-dice-border"
              }
            >
              {badge}
            </span>
          </AnimateInView>
        )}
        <AnimateInView animation="fade-up" delay={badge ? 80 : 0}>
          <h1
            className={
              isDark
                ? "font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-6 leading-tight"
                : "font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-dice-black mt-6 leading-tight"
            }
          >
            {title}
          </h1>
        </AnimateInView>
        {description && (
          <AnimateInView animation="fade-up" delay={badge ? 120 : 60}>
            <p
              className={
                isDark
                  ? "mt-5 text-lg text-white/80 max-w-2xl mx-auto"
                  : "mt-5 text-lg text-dice-muted max-w-2xl mx-auto"
              }
            >
              {description}
            </p>
          </AnimateInView>
        )}
        {(ctaLabel || secondaryCtaLabel) && (
          <AnimateInView animation="fade-up" delay={badge ? 160 : 100} className="mt-8 flex flex-wrap justify-center gap-4">
            {ctaLabel && ctaHref && (
              <Link href={ctaHref} className="btn-primary inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-dice-primary text-white font-semibold shadow-lg">
                {ctaLabel}
              </Link>
            )}
            {secondaryCtaLabel && secondaryCtaHref && (
              <Link
                href={secondaryCtaHref}
                className={
                  isDark
                    ? "inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-white/40 text-white font-semibold hover:bg-white/10 hover:border-white"
                    : "btn-secondary inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-dice-border text-dice-text font-semibold hover:border-dice-primary/50"
                }
              >
                {secondaryCtaLabel}
              </Link>
            )}
          </AnimateInView>
        )}
      </div>
    </section>
  );
}
