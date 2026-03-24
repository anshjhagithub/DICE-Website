"use client";

import { AnimateInView } from "@/components/shared/AnimateInView";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";

type BulletItem = { text: string; icon?: string };

type ProductFeatureSectionProps = {
  badge?: string;
  title: string;
  description: string;
  bullets?: BulletItem[];
  imagePath: string;
  imageAlt: string;
  placeholderLabel: string;
  videoPath?: string;
  reverse?: boolean;
  variant?: "default" | "surface" | "dark";
};

const BG_MAP = {
  default: "bg-gradient-to-br from-section-light via-section-slate to-section-white",
  surface: "bg-gradient-to-br from-section-slate via-section-light to-section-white",
  dark: "bg-[#0c0c10]/95",
};

export function ProductFeatureSection({
  badge,
  title,
  description,
  bullets,
  imagePath,
  imageAlt,
  placeholderLabel,
  videoPath,
  reverse = false,
  variant = "default",
}: ProductFeatureSectionProps) {
  const bg = BG_MAP[variant];
  const isDark = variant === "dark";

  return (
    <section className={`relative py-16 lg:py-24 ${bg} border-y border-dice-border`}>
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/3 via-transparent to-dice-secondary/3 animate-gradient-drift" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dice-accent/5 rounded-full blur-3xl animate-float-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-dice-primary/5 rounded-full blur-3xl animate-float-blob" style={{ animationDelay: "-4s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
          {/* Media panel */}
          <AnimateInView
            animation={reverse ? "fade-right" : "fade-left"}
            className={`relative w-full ${reverse ? "lg:order-2" : ""}`}
          >
            <div className="aspect-video min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden rounded-2xl border border-dice-border/20 shadow-2xl bg-gradient-to-br from-dice-primary/5 via-dice-secondary/5 to-dice-accent/5 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
              <ExpenseMedia
                imagePath={imagePath}
                videoPath={videoPath}
                alt={imageAlt}
                placeholderLabel={placeholderLabel}
                className="w-full h-full"
              />
            </div>
          </AnimateInView>

          {/* Text panel */}
          <AnimateInView
            animation={reverse ? "fade-left" : "fade-right"}
            className={reverse ? "lg:order-1" : ""}
          >
            {badge && (
              <span className="inline-block px-3 py-1.5 rounded-full bg-dice-primary/15 text-dice-primary text-sm font-semibold mb-4 border border-dice-primary/25">
                {badge}
              </span>
            )}
            <h2 className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl ${isDark ? "text-white" : "text-dice-black"}`}>
              {title}
            </h2>
            <p className={`mt-5 text-lg leading-relaxed ${isDark ? "text-white/70" : "text-dice-muted"}`}>
              {description}
            </p>
            {bullets && bullets.length > 0 && (
              <ul className="mt-6 space-y-3">
                {bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-dice-primary/15 text-dice-primary flex items-center justify-center text-xs font-bold mt-0.5">
                      {b.icon ?? "✓"}
                    </span>
                    <span className={`text-sm ${isDark ? "text-white/80" : "text-dice-muted"}`}>{b.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
