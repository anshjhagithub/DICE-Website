"use client";

import Link from "next/link";
import { AnimateInView } from "@/components/shared/AnimateInView";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";

type Stat = { value: string; label: string };

type ProductHeroSectionProps = {
  badge: string;
  title: string;
  titleHighlight?: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  stats?: Stat[];
  imagePath: string;
  imageAlt: string;
  videoPath?: string;
  placeholderLabel: string;
};

export function ProductHeroSection({
  badge,
  title,
  titleHighlight,
  description,
  primaryCta = { label: "Book a Demo", href: "/contact" },
  secondaryCta,
  stats,
  imagePath,
  imageAlt,
  videoPath,
  placeholderLabel,
}: ProductHeroSectionProps) {
  return (
    <section className="relative min-h-[88vh] flex items-center pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden bg-transparent">
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "linear-gradient(105deg, rgba(250,250,252,0.97) 0%, rgba(250,250,252,0.90) 55%, rgba(250,250,252,0.75) 100%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(10,10,15,1) 1px, transparent 1px), linear-gradient(90deg, rgba(10,10,15,1) 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />
      {/* Ambient blobs */}
      <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-dice-primary/6 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-dice-accent/5 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <AnimateInView animation="fade-up">
              <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-dice-primary bg-dice-primary/12 border border-dice-primary/25 mb-6">
                {badge}
              </span>
            </AnimateInView>
            <AnimateInView animation="fade-up" delay={60}>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] leading-[1.05] tracking-tight text-dice-black">
                {titleHighlight ? (
                  <>
                    {title} <span className="text-gradient-primary">{titleHighlight}</span>
                  </>
                ) : title}
              </h1>
            </AnimateInView>
            <AnimateInView animation="fade-up" delay={120} className="mt-6">
              <p className="text-lg sm:text-xl text-dice-muted max-w-xl leading-relaxed">
                {description}
              </p>
            </AnimateInView>
            <AnimateInView animation="fade-up" delay={180} className="mt-8 flex flex-wrap gap-4">
              <Link
                href={primaryCta.href}
                className="btn-primary inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-dice-primary text-white font-semibold shadow-lg hover:bg-[var(--dice-primary-hover)] transition-colors"
              >
                {primaryCta.label}
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="btn-secondary inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-2 border-dice-border text-dice-black font-semibold hover:bg-dice-primary hover:text-white hover:border-dice-primary transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </AnimateInView>
            {stats && stats.length > 0 && (
              <AnimateInView animation="fade-in" delay={260} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-dice-muted">
                {stats.map((s) => (
                  <span key={s.label}>
                    <span className="font-semibold text-dice-black">{s.value}</span>{" "}
                    {s.label}
                  </span>
                ))}
              </AnimateInView>
            )}
          </div>

          {/* Right: Media */}
          <AnimateInView animation="fade-right" delay={100} className="relative">
            <div className="relative w-full aspect-[4/3] min-h-[300px] sm:min-h-[360px] lg:min-h-[440px] lg:aspect-[16/10]">
              <div className="absolute inset-0 rounded-2xl overflow-hidden border border-dice-border/20 bg-gradient-to-br from-dice-primary/5 via-dice-secondary/5 to-dice-accent/5 shadow-2xl z-10 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
                <ExpenseMedia
                  imagePath={imagePath}
                  videoPath={videoPath}
                  alt={imageAlt}
                  placeholderLabel={placeholderLabel}
                  autoPlay
                />
              </div>
              {/* Floating accent cards */}
              <div className="absolute -bottom-4 -right-4 w-[42%] aspect-video rounded-xl border border-dice-border/20 bg-gradient-to-br from-dice-accent/5 via-dice-primary/5 to-dice-secondary/5 shadow-xl backdrop-blur-sm expense-float-screen z-0 hidden sm:block" />
              <div className="absolute -top-3 -right-8 w-[35%] aspect-[4/3] rounded-xl border border-dice-border/20 bg-gradient-to-br from-dice-secondary/5 via-dice-accent/5 to-dice-primary/5 expense-float-screen expense-float-screen-2 z-0 hidden md:block" />
            </div>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
