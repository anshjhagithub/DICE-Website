"use client";

import { useRef, useState, useEffect } from "react";

const defaultOptions: IntersectionObserverInit = {
  threshold: 0.1,
  rootMargin: "0px 0px -40px 0px",
};

export function useInView(once = true, options: Partial<IntersectionObserverInit> = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const threshold = options.threshold ?? defaultOptions.threshold;
  const rootMargin = options.rootMargin ?? defaultOptions.rootMargin;

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && inView)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once, inView, threshold, rootMargin]);

  return { ref, inView };
}
