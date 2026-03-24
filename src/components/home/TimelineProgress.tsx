"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";

const SECTIONS = [
  { id: 'hero', label: 'Hero', progress: 0 },
  { id: 'capabilities', label: 'Capabilities', progress: 10 },
  { id: 'trusted', label: 'Trusted By', progress: 20 },
  { id: 'showcase', label: 'Showcase', progress: 30 },
  { id: 'products', label: 'Products', progress: 40 },
  { id: 'ai', label: 'AI Agents', progress: 50 },
  { id: 'how', label: 'How It Works', progress: 60 },
  { id: 'stats', label: 'Stats', progress: 70 },
  { id: 'comparison', label: 'Comparison', progress: 80 },
  { id: 'testimonials', label: 'Testimonials', progress: 85 },
  { id: 'integrations', label: 'Integrations', progress: 90 },
  { id: 'cta', label: 'Get Started', progress: 100 }
];

export function TimelineProgress() {
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const progress = v * 100;
      const currentSection = SECTIONS.findIndex((section, index) => {
        const nextSection = SECTIONS[index + 1];
        if (nextSection) {
          return progress >= section.progress && progress < nextSection.progress;
        }
        return progress >= section.progress;
      });
      setActiveSection(Math.max(0, currentSection));
    });

    return unsubscribe;
  }, [scrollYProgress]);

  const scrollToSection = (index: number) => {
    const sectionElement = document.getElementById(SECTIONS[index].id);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
    >
      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-96 bg-gray-200" />
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-500"
          style={{ height: `${(activeSection / (SECTIONS.length - 1)) * 100}%` }}
        />

        {/* Timeline dots */}
        <div className="flex flex-col gap-6 relative">
          {SECTIONS.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="relative group"
            >
              {/* Dot */}
              <motion.button
                onClick={() => scrollToSection(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 relative z-10 ${
                  index <= activeSection
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                whileHover={{ scale: 1.5 }}
                whileTap={{ scale: 0.8 }}
              />

              {/* Active indicator */}
              {index === activeSection && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 w-6 h-6 -m-1.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20"
                />
              )}

              {/* Label */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200">
                  <span className="text-sm font-medium text-gray-700">
                    {section.label}
                  </span>
                </div>
              </div>

              {/* Progress percentage */}
              <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                <div className="bg-gray-900 px-2 py-1 rounded text-white text-xs font-medium">
                  {section.progress}%
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current section label */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
            {SECTIONS[activeSection].label}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
