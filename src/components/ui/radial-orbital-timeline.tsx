"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Link2, Zap } from "lucide-react";

export interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
  href?: string;
  ctaLabel?: string;
}

export interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
  centerLabel?: string;
  centerSubLabel?: string;
  className?: string;
}

export default function RadialOrbitalTimeline({
  timelineData,
  centerLabel = "DICE",
  centerSubLabel = "Products",
  className,
}: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>(
    {}
  );
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [radius, setRadius] = useState<number>(200);

  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const idsSet = useMemo(() => new Set(timelineData.map((t) => t.id)), [
    timelineData,
  ]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeRadius = () => {
      const rect = el.getBoundingClientRect();
      const minDim = Math.min(rect.width, rect.height);
      const next = Math.max(125, Math.min(220, Math.floor(minDim / 2 - 80)));
      setRadius(next);
    };

    computeRadius();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", computeRadius);
      return () => window.removeEventListener("resize", computeRadius);
    }

    const ro = new ResizeObserver(() => computeRadius());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        const keyId = Number(key);
        if (keyId !== id) newState[keyId] = false;
      });

      const nextExpanded = !prev[id];
      newState[id] = nextExpanded;

      if (nextExpanded) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id).filter((relId) =>
          idsSet.has(relId)
        );
        const newPulse: Record<number, boolean> = {};
        relatedItems.forEach((relId) => {
          newPulse[relId] = true;
        });
        setPulseEffect(newPulse);

        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }

      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer: ReturnType<typeof setInterval> | undefined;

    if (autoRotate) {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.28) % 360;
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }

    return () => {
      if (rotationTimer) clearInterval(rotationTimer);
    };
  }, [autoRotate]);

  const centerViewOnNode = (nodeId: number) => {
    if (!nodeRefs.current[nodeId]) return;
    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;
    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.5,
      Math.min(1, 0.5 + 0.5 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, radian, zIndex, opacity };
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    return getRelatedItems(activeNodeId).includes(itemId);
  };

  const getStatusStyles = (status: TimelineItem["status"]): string => {
    switch (status) {
      case "completed":
        return "text-white bg-white/10 border-white/25";
      case "in-progress":
        return "text-black bg-white border-white";
      case "pending":
        return "text-white bg-white/5 border-white/20";
      default:
        return "text-white bg-white/5 border-white/20";
    }
  };

  return (
    <div
      className={`w-full relative flex items-center justify-center overflow-hidden ${
        className ?? "h-[520px]"
      }`}
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -inset-24 bg-[radial-gradient(circle_at_center,rgba(255,92,0,0.12),transparent_55%)]" />
        <div className="absolute -inset-24 bg-[radial-gradient(circle_at_25%_30%,rgba(24,240,255,0.10),transparent_60%)]" />
        <div className="absolute -inset-24 bg-[radial-gradient(circle_at_75%_70%,rgba(178,80,255,0.10),transparent_60%)]" />
      </div>

      <div className="relative w-full h-full flex items-center justify-center">
        <div
          className="absolute inset-0 flex items-center justify-center"
          ref={orbitRef}
          style={{ perspective: "1000px" }}
        >
          <div className="absolute w-[22rem] h-[22rem] rounded-full border border-white/10" />
          <div className="absolute w-[28rem] h-[28rem] rounded-full border border-white/5" />

          <div className="absolute w-[84px] h-[84px] rounded-full bg-gradient-to-br from-dice-primary via-fuchsia-500 to-teal-400 shadow-[0_0_40px_rgba(255,92,0,0.35)] flex items-center justify-center z-10">
            <div className="absolute w-[102px] h-[102px] rounded-full border border-white/15 animate-ping opacity-60" />
            <div
              className="absolute w-[124px] h-[124px] rounded-full border border-white/10 animate-ping opacity-40"
              style={{ animationDelay: "0.55s" }}
            />
            <div className="w-[72px] h-[72px] rounded-full bg-black/75 border border-white/15 backdrop-blur-md flex flex-col items-center justify-center text-center px-2">
              <div className="text-[13px] font-semibold tracking-[0.22em] text-white">
                {centerLabel}
              </div>
              <div className="text-[10px] text-white/60 -mt-0.5">
                {centerSubLabel}
              </div>
            </div>
          </div>

          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = !!expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = !!pulseEffect[item.id];
            const Icon = item.icon;

            const nodeStyle: React.CSSProperties = {
              transform: `translate(${position.x}px, ${position.y}px)`,
              zIndex: isExpanded ? 200 : position.zIndex,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => {
                  nodeRefs.current[item.id] = el;
                }}
                className="absolute transition-all duration-700 cursor-pointer select-none"
                style={nodeStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
              >
                <div
                  className={`absolute rounded-full -inset-1 ${
                    isPulsing ? "animate-pulse duration-1000" : ""
                  }`}
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)",
                    width: `${item.energy * 0.45 + 42}px`,
                    height: `${item.energy * 0.45 + 42}px`,
                    left: `-${(item.energy * 0.45 + 42 - 40) / 2}px`,
                    top: `-${(item.energy * 0.45 + 42 - 40) / 2}px`,
                  }}
                />

                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${
                      isExpanded
                        ? "bg-white text-black"
                        : isRelated
                        ? "bg-white/50 text-black"
                        : "bg-black/70 text-white"
                    }
                    border-2
                    ${
                      isExpanded
                        ? "border-white shadow-lg shadow-white/25"
                        : isRelated
                        ? "border-white animate-pulse"
                        : "border-white/40"
                    }
                    transition-all duration-300 transform
                    ${isExpanded ? "scale-150" : ""}
                  `}
                >
                  <Icon size={16} />
                </div>

                <div
                  className={`
                    absolute top-12 whitespace-nowrap
                    text-xs font-semibold tracking-wider
                    transition-all duration-300
                    ${isExpanded ? "text-white scale-125" : "text-white/70"}
                  `}
                >
                  {item.title}
                </div>

                {isExpanded && (
                  <div className="absolute top-20 left-1/2 -translate-x-1/2 w-72 bg-black/80 backdrop-blur-lg border border-white/20 shadow-xl shadow-black/40 rounded-2xl overflow-visible">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-white/40" />
                    <div className="p-5 pb-3">
                      <div className="flex justify-between items-center">
                        <span
                          className={`px-2 py-0.5 text-[10px] tracking-wider font-semibold rounded-full border ${getStatusStyles(
                            item.status
                          )}`}
                        >
                          {item.status === "completed"
                            ? "LIVE"
                            : item.status === "in-progress"
                            ? "IN PROGRESS"
                            : "COMING SOON"}
                        </span>
                        <span className="text-xs font-mono text-white/50">
                          {item.date}
                        </span>
                      </div>

                      <div className="mt-2 text-sm font-semibold text-white">
                        {item.category}
                      </div>
                    </div>

                    <div className="px-5 pb-5 text-xs text-white/80">
                      <p>{item.content}</p>

                      <div className="mt-4 pt-3 border-t border-white/10">
                        <div className="flex justify-between items-center text-xs mb-1 text-white/80">
                          <span className="flex items-center">
                            <Zap size={10} className="mr-1" />
                            Coverage
                          </span>
                          <span className="font-mono">{item.energy}%</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-teal-400 via-blue-500 to-fuchsia-500"
                            style={{ width: `${item.energy}%` }}
                          />
                        </div>
                      </div>

                      {item.relatedIds.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-white/10">
                          <div className="flex items-center mb-2">
                            <Link2 size={10} className="text-white/70 mr-1" />
                            <div className="text-[10px] uppercase tracking-wider font-medium text-white/70">
                              Works with
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {item.relatedIds
                              .filter((relId) => idsSet.has(relId))
                              .map((relatedId) => {
                                const relatedItem = timelineData.find(
                                  (i) => i.id === relatedId
                                );
                                return (
                                  <button
                                    key={relatedId}
                                    type="button"
                                    className="flex items-center h-7 px-2 text-[11px] rounded-lg border border-white/15 bg-transparent hover:bg-white/10 text-white/80 hover:text-white transition-all"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleItem(relatedId);
                                    }}
                                  >
                                    {relatedItem?.title}
                                    <ArrowRight
                                      size={10}
                                      className="ml-1 text-white/60"
                                    />
                                  </button>
                                );
                              })}
                          </div>
                        </div>
                      )}

                      {item.href && (
                        <div className="mt-4 pt-3 border-t border-white/10">
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-2 text-dice-primary font-semibold hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {item.ctaLabel ?? "Learn more"}
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

