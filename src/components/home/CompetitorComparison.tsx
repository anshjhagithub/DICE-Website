"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { GripVertical } from "lucide-react";
import { AnimateInView } from "@/components/shared/AnimateInView";

type CellValue = boolean | "partial";
const ROWS: { feature: string; dice: CellValue; ramp: CellValue; brex: CellValue }[] = [
  { feature: "UPI-native payments", dice: true, ramp: false, brex: false },
  { feature: "GST compliance engine", dice: true, ramp: false, brex: false },
  { feature: "Indian ERP integrations (Tally, SAP, Zoho)", dice: true, ramp: "partial", brex: "partial" },
  { feature: "No-code workflow builder", dice: true, ramp: "partial", brex: "partial" },
  { feature: "Multi-entity Indian setup", dice: true, ramp: "partial", brex: true },
  { feature: "Vendor marketplace embedded", dice: true, ramp: false, brex: false },
  { feature: "Discretionary + corporate spend unified", dice: true, ramp: "partial", brex: "partial" },
  { feature: "Audit engine with GPS verification", dice: true, ramp: false, brex: false },
  { feature: "Pricing for Indian market", dice: true, ramp: false, brex: false },
];

function Cell({ value }: { value: CellValue }) {
  if (value === true) return <span className="text-dice-accent font-semibold">✓</span>;
  if (value === "partial") return <span className="text-dice-gold">⚠</span>;
  return <span className="text-white/40">—</span>;
}

export function CompetitorComparison() {
  const [inset, setInset] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateInset = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.min(Math.max((x / rect.width) * 100, 10), 90);
    setInset(pct);
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!dragging) return;
      updateInset(e.clientX);
    },
    [dragging, updateInset]
  );

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!dragging || !e.touches[0]) return;
      updateInset(e.touches[0].clientX);
    },
    [dragging, updateInset]
  );

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateInView animation="fade-up" className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Built for India. Better than the rest.
          </h2>
          <p className="text-xl text-slate-300 leading-relaxed">
            Ramp and Brex are built for American startups. Dice is engineered for Indian enterprise 
            complexity — GST, UPI, multi-entity, and the way approvals actually work here.
          </p>
        </AnimateInView>

        {/* Split comparison panel */}
        <AnimateInView animation="scale-in" delay={100}>
          <div
            ref={containerRef}
            className="relative rounded-2xl border border-white/15 overflow-hidden select-none cursor-ew-resize"
            style={{ minHeight: 520 }}
            onMouseMove={onMouseMove}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            onTouchMove={onTouchMove}
            onTouchEnd={() => setDragging(false)}
          >
            {/* LEFT PANEL — Dice */}
            <div className="absolute inset-0 bg-slate-800/50 backdrop-blur-xl">
              <div className="flex h-full">
                {/* Dice column */}
                <div className="flex flex-col w-full">
                  {/* Header */}
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-700 bg-gradient-to-r from-orange-500/10 to-purple-500/10">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-400 to-purple-400 animate-pulse" />
                    <span className="font-display font-bold text-white text-lg">Dice</span>
                    <span className="ml-auto text-xs text-slate-400 font-medium bg-orange-500/20 px-2 py-1 rounded-full">Built for India</span>
                  </div>
                  {/* Rows */}
                  <div className="flex-1 overflow-hidden">
                    {ROWS.map((row, i) => (
                      <motion.div
                        key={row.feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className={`flex items-center justify-between px-6 py-4 ${
                          i !== ROWS.length - 1 ? "border-b border-slate-700/50" : ""
                        } hover:bg-white/5 transition-colors`}
                      >
                        <span className="text-sm text-slate-300 pr-4">{row.feature}</span>
                        <span className="shrink-0 text-base w-6 text-center">
                          <Cell value={row.dice} />
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL — Ramp + Brex (revealed by drag) */}
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-xl"
              style={{ clipPath: `inset(0 0 0 ${inset}%)` }}
            >
              <div className="flex h-full">
                <div className="flex flex-col w-1/2">
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-700 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
                    <span className="font-display font-bold text-white/70 text-lg">Ramp</span>
                    <span className="ml-auto text-xs text-slate-500 font-medium bg-blue-500/20 px-2 py-1 rounded-full">US-focused</span>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    {ROWS.map((row, i) => (
                      <div
                        key={row.feature}
                        className={`flex items-center justify-between px-6 py-3 ${
                          i !== ROWS.length - 1 ? "border-b border-white/8" : ""
                        }`}
                      >
                        <span className="text-sm text-white/40 pr-4">{row.feature}</span>
                        <span className="shrink-0 text-base w-6 text-center">
                          <Cell value={row.ramp} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col w-1/2 border-l border-white/10">
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 bg-white/3">
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                    <span className="font-display font-bold text-white/50 text-lg">Brex</span>
                    <span className="ml-auto text-xs text-white/30 font-medium">US-focused</span>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    {ROWS.map((row, i) => (
                      <div
                        key={row.feature}
                        className={`flex items-center justify-between px-6 py-3 ${
                          i !== ROWS.length - 1 ? "border-b border-white/8" : ""
                        }`}
                      >
                        <span className="text-sm text-white/40 pr-4">{row.feature}</span>
                        <span className="shrink-0 text-base w-6 text-center">
                          <Cell value={row.brex} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Drag divider */}
            <div
              className="absolute top-0 bottom-0 z-20 flex items-center justify-center"
              style={{ left: `${inset}%`, transform: "translateX(-50%)" }}
            >
              {/* Line */}
              <div className="absolute top-0 bottom-0 w-px bg-white/25" />
              {/* Handle */}
              <button
                className="relative z-30 flex items-center justify-center w-9 h-9 rounded-full bg-dice-primary shadow-lg shadow-orange-500/40 border border-orange-400/50 cursor-ew-resize hover:scale-110 transition-transform"
                onMouseDown={(e) => {
                  e.preventDefault();
                  setDragging(true);
                  updateInset(e.clientX);
                }}
                onTouchStart={(e) => {
                  setDragging(true);
                  if (e.touches[0]) updateInset(e.touches[0].clientX);
                }}
              >
                <GripVertical className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Drag hint label — fades after interaction */}
            {!dragging && inset === 50 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <span className="text-xs text-white/40 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                  Drag to compare
                </span>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-5">
            <span className="flex items-center gap-1.5 text-xs text-white/50">
              <span className="text-dice-accent">✓</span> Fully supported
            </span>
            <span className="flex items-center gap-1.5 text-xs text-white/50">
              <span className="text-dice-gold">⚠</span> Partial
            </span>
            <span className="flex items-center gap-1.5 text-xs text-white/50">
              <span className="text-white/40">—</span> Not available
            </span>
          </div>
        </AnimateInView>
      </div>
    </section>
  );
}
