"use client";

import { AnimateInView } from "@/components/shared/AnimateInView";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";

type Props = {
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  placeholderLabel: string;
  videoPath?: string;
  reverse?: boolean;
  variant?: "default" | "surface";
  /** Optional badge that pops in (e.g. "AI-powered", "New") */
  badge?: string;
};

export function ExpenseFeatureBlock({ title, description, imagePath, imageAlt, placeholderLabel, videoPath, reverse = false, variant = "default", badge }: Props) {
  const sectionBg = variant === "surface" ? "bg-section-slate" : "bg-section-light";
  
  return (
    <section className={`relative py-16 lg:py-24 ${sectionBg} backdrop-blur-md border-y border-dice-border`}>
      {/* Dynamic animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/3 via-transparent to-dice-secondary/3 animate-gradient-drift" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dice-accent/5 rounded-full blur-3xl animate-float-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-dice-primary/5 rounded-full blur-3xl animate-float-blob" style={{ animationDelay: "-4s" }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
          <AnimateInView animation={reverse ? "fade-right" : "fade-left"} className={`relative w-full ${reverse ? "lg:order-2" : ""}`}>
            <div className="aspect-video min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-dice-border shadow-card expense-ken-burns bg-white/80 backdrop-blur-sm">
              <ExpenseMedia
                imagePath={imagePath}
                videoPath={videoPath}
                alt={imageAlt}
                placeholderLabel={placeholderLabel}
              />
            </div>
          </AnimateInView>
          <AnimateInView animation={reverse ? "fade-left" : "fade-right"} className={reverse ? "lg:order-1" : ""}>
            {badge && (
              <span className="inline-block px-3 py-1.5 rounded-full bg-dice-primary/20 text-dice-primary text-sm font-semibold mb-4 border border-dice-primary/30 animate-pop-in opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: "400ms" }}>
                {badge}
              </span>
            )}
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-dice-black">
              {title}
            </h2>
            <p className="mt-6 text-dice-muted text-lg leading-relaxed">
              {description}
            </p>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
