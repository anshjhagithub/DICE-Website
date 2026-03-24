"use client";

import { AnimateInView } from "@/components/shared/AnimateInView";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";

type Stat = {
  value: string;
  numericValue?: number;
  suffix?: string;
  label: string;
};

type ProductStatsBarProps = {
  stats: Stat[];
  variant?: "dark" | "gradient";
};

export function ProductStatsBar({ stats, variant = "dark" }: ProductStatsBarProps) {
  const isDark = variant === "dark";
  return (
    <section className={`relative py-12 lg:py-16 border-y ${isDark ? "bg-[#0d0d12] border-white/10" : "bg-gradient-to-r from-dice-primary via-[#E55A00] to-dice-secondary border-white/0"}`}>
      {isDark && <div className="absolute inset-0 bg-gradient-to-r from-dice-primary/10 via-transparent to-dice-secondary/10" />}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((s) => (
            <AnimateInView key={s.label} animation="fade-up" className="text-center">
              <div className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl ${isDark ? "text-white" : "text-white"}`}>
                {s.numericValue !== undefined ? (
                  <>
                    <AnimatedCounter value={s.numericValue} suffix={s.suffix ?? ""} />
                  </>
                ) : (
                  s.value
                )}
              </div>
              <p className={`mt-2 text-sm ${isDark ? "text-white/60" : "text-white/80"}`}>{s.label}</p>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  );
}
