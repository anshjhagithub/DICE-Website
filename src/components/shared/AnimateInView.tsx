"use client";

import { useInView } from "@/hooks/useInView";

type Animation = "fade-up" | "fade-in" | "scale-in" | "fade-left" | "fade-right";

type Props = {
  children: React.ReactNode;
  animation?: Animation;
  delay?: number;
  className?: string;
};

const animationClass: Record<Animation, string> = {
  "fade-up": "animate-fade-up",
  "fade-in": "animate-fade-in",
  "scale-in": "animate-scale-in",
  "fade-left": "animate-fade-left",
  "fade-right": "animate-fade-right",
};

export function AnimateInView({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
}: Props) {
  const { ref, inView } = useInView(true);
  const base = animationClass[animation];
  const visible = inView ? "animate-in-view" : "animate-initial";
  const style = delay ? { animationDelay: `${delay}ms` } : undefined;

  return (
    <div ref={ref} className={`${base} ${visible} ${className}`} style={style}>
      {children}
    </div>
  );
}
