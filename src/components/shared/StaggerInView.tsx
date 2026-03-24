"use client";

import { useInView } from "@/hooks/useInView";

type Props = { children: React.ReactNode; className?: string };

export function StaggerInView({ children, className = "" }: Props) {
  const { ref, inView } = useInView(true);
  return (
    <div
      ref={ref}
      className={`stagger-children ${inView ? "in-view" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
