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
  if (value === true) return <span className="text-green-600 font-semibold">✓</span>;
  if (value === "partial") return <span className="text-yellow-600">⚠</span>;
  return <span className="text-gray-400">—</span>;
}

export function LightCompetitorComparison() {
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
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-100/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateInView animation="fade-up" className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Built for India. Better than the rest.
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Ramp and Brex are built for American startups. Dice is engineered for Indian enterprise 
            complexity — GST, UPI, multi-entity, and the way approvals actually work here.
          </p>
        </AnimateInView>

        {/* Split comparison panel */}
        <AnimateInView animation="scale-in" delay={100}>
          <div
            ref={containerRef}
            className="relative rounded-2xl border border-gray-200 overflow-hidden select-none cursor-ew-resize shadow-xl"
            style={{ minHeight: 520 }}
            onMouseMove={onMouseMove}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            onTouchMove={onTouchMove}
            onTouchEnd={() => setDragging(false)}
          >
            {/* LEFT PANEL — Dice */}
            <div className="absolute inset-0 bg-white">
              <div className="flex h-full">
                {/* Dice column */}
                <div className="flex flex-col w-full">
                  {/* Header */}
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-purple-50">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-400 to-purple-400 animate-pulse" />
                    <span className="font-display font-bold text-gray-900 text-lg">Dice</span>
                    <span className="ml-auto text-xs text-gray-600 font-medium bg-orange-100 px-2 py-1 rounded-full">Built for India</span>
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
                          i !== ROWS.length - 1 ? "border-b border-gray-100" : ""
                        } hover:bg-gray-50 transition-colors`}
                      >
                        <span className="text-sm text-gray-700 pr-4">{row.feature}</span>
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
              className="absolute inset-0 bg-gray-50"
              style={{ clipPath: `inset(0 0 0 ${inset}%)` }}
            >
              <div className="flex h-full">
                <div className="flex flex-col w-1/2">
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
                    <span className="font-display font-bold text-gray-700 text-lg">Ramp</span>
                    <span className="ml-auto text-xs text-gray-500 font-medium bg-blue-100 px-2 py-1 rounded-full">US-focused</span>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    {ROWS.map((row, i) => (
                      <div
                        key={row.feature}
                        className={`flex items-center justify-between px-6 py-3 ${
                          i !== ROWS.length - 1 ? "border-b border-gray-100" : ""
                        }`}
                      >
                        <span className="text-sm text-gray-500 pr-4">{row.feature}</span>
                        <span className="shrink-0 text-base w-6 text-center">
                          <Cell value={row.ramp} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col w-1/2 border-l border-gray-200">
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
                    <span className="font-display font-bold text-gray-700 text-lg">Brex</span>
                    <span className="ml-auto text-xs text-gray-500 font-medium bg-purple-100 px-2 py-1 rounded-full">US-focused</span>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    {ROWS.map((row, i) => (
                      <div
                        key={row.feature}
                        className={`flex items-center justify-between px-6 py-3 ${
                          i !== ROWS.length - 1 ? "border-b border-gray-100" : ""
                        }`}
                      >
                        <span className="text-sm text-gray-500 pr-4">{row.feature}</span>
                        <span className="shrink-0 text-base w-6 text-center">
                          <Cell value={row.brex} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Draggable handle */}
            <motion.div
              animate={{ x: `${inset}%` }}
              style={{ left: `${inset}%`, transform: "translateX(-50%)" }}
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize"
              onMouseDown={() => setDragging(true)}
              onTouchStart={() => setDragging(true)}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <GripVertical className="w-4 h-4 text-gray-600" />
              </div>
            </motion.div>
          </div>
        </AnimateInView>
      </div>
    </section>
  );
}
