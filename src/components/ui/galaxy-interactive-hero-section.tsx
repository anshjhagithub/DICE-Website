"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

// ─── Animated ticker rows ───────────────────────────────────────────
const TICKER_ROW_1 = [
  "Expense Management", "•", "Procurement", "•", "Accounts Payable", "•", "Travel Booking", "•",
  "Bill Payments", "•", "Imprest Payments", "•", "QR Advance", "•", "Corporate Cards", "•",
];
const TICKER_ROW_2 = [
  "AI OCR Receipts", "•", "3-Way Matching", "•", "E-Negotiation", "•", "PayableGPT", "•",
  "Scanner Room", "•", "BBPS Payments", "•", "UPI Integration", "•", "GPS Mileage", "•",
];
const TICKER_ROW_3 = [
  "Policy Compliance", "•", "Maker-Checker", "•", "Vendor Portal", "•", "ERP Sync", "•",
  "Auto-Pay", "•", "Reimbursements", "•", "Audit Trail", "•", "Multi-Entity", "•",
];

function TickerRow({ items, reverse, speed, opacity = 0.07 }: { items: string[]; reverse?: boolean; speed: number; opacity?: number }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap py-1.5">
      <div
        className="inline-flex gap-6"
        style={{
          animation: `ticker${reverse ? "Reverse" : "Forward"} ${speed}s linear infinite`,
          willChange: "transform",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              color: item === "•"
                ? `rgba(255,92,0,${opacity * 0.6})`
                : `rgba(10,10,15,${opacity})`,
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.03em",
              userSelect: "none",
              cursor: "default",
              flexShrink: 0,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Floating UI mini-cards ───────────────────────────────────────────
function FloatingCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`absolute bg-white/90 backdrop-blur-2xl border border-black/10 shadow-2xl rounded-2xl px-4 py-3 pointer-events-none ${className}`}>
      {children}
    </div>
  );
}

// ─── Live typing headline ─────────────────────────────────────────────
const ROTATING_WORDS = ["spend", "finance", "compliance", "payments", "procurement"];

export function GalaxyInteractiveHeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // scroll parallax fade
  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      requestAnimationFrame(() => {
        const opacity = 1 - Math.min(window.pageYOffset / 500, 1);
        if (contentRef.current) contentRef.current.style.opacity = opacity.toString();
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // typewriter effect
  useEffect(() => {
    const word = ROTATING_WORDS[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting) {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
      } else {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex]);

  return (
    <div className="relative min-h-[100vh] overflow-hidden bg-[#FAFAFC]">
      {/* ── Ambient gradient ─────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-[-10%]"
          style={{
            background: `
              radial-gradient(ellipse 60% 45% at 12% 18%, rgba(255,92,0,0.11) 0%, transparent 65%),
              radial-gradient(ellipse 55% 50% at 85% 16%, rgba(123,47,255,0.09) 0%, transparent 62%),
              radial-gradient(ellipse 65% 50% at 50% 88%, rgba(0,200,150,0.07) 0%, transparent 60%)
            `,
            animation: "ambientShift 22s ease-in-out infinite",
          }}
        />
      </div>

      {/* ── Fine dot grid ──────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.032]"
        style={{
          backgroundImage: "radial-gradient(circle, #0A0A0F 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* ── Ticker rows (background) ─────── */}
      <div
        className="absolute inset-0 flex flex-col justify-center gap-0 pointer-events-none select-none"
        style={{ paddingTop: "64px" }}
      >
        {[TICKER_ROW_1, TICKER_ROW_2, TICKER_ROW_3, TICKER_ROW_1, TICKER_ROW_2, TICKER_ROW_3, TICKER_ROW_1, TICKER_ROW_2, TICKER_ROW_3, TICKER_ROW_1].map((row, i) => (
          <TickerRow key={i} items={row} reverse={i % 2 !== 0} speed={55 + i * 5} opacity={0.06} />
        ))}
      </div>

      {/* ── Radial masking overlay ─────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 85% at 32% 50%,
              rgba(250,250,252,0.98) 0%,
              rgba(250,250,252,0.94) 32%,
              rgba(250,250,252,0.72) 58%,
              rgba(250,250,252,0.08) 100%
            ),
            linear-gradient(to bottom, rgba(250,250,252,0.75) 0%, rgba(250,250,252,0.04) 35%, rgba(250,250,252,0.04) 70%, rgba(250,250,252,0.85) 100%)
          `,
        }}
      />

      {/* ── Floating live UI cards ─────── */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        <FloatingCard className="top-[24%] right-[9%] expense-float-screen">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-green-400/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
            <div>
              <div className="text-[11px] text-[#6B7280]">Reimbursed instantly</div>
              <div className="font-bold text-[#0A0A0F] text-sm">₹14,320</div>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard className="top-[41%] right-[5%] expense-float-screen-2">
          <div className="flex items-center gap-2.5">
            <div className="text-lg">🤖</div>
            <div>
              <div className="text-[10px] text-[#6B7280]">PayableGPT</div>
              <div className="font-semibold text-[#0A0A0F] text-xs">Invoice matched ✓</div>
              <div className="text-[10px] text-green-600 font-medium">3-way • Auto-approved</div>
            </div>
          </div>
        </FloatingCard>

        <FloatingCard className="top-[60%] right-[13%] expense-float-screen-3">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">✈️</span>
            <div>
              <div className="font-semibold text-[#0A0A0F] text-sm">BOM → DEL</div>
              <div className="text-[10px] text-[#6B7280]">Policy compliant • ₹6,450</div>
            </div>
            <span className="text-[10px] font-bold text-green-600 bg-green-100 rounded-full px-2 py-0.5">✓</span>
          </div>
        </FloatingCard>

        <FloatingCard className="top-[28%] right-[27%] expense-float-screen-4">
          <div className="flex items-center gap-2">
            <span className="text-base">📱</span>
            <div>
              <div className="text-[10px] text-[#6B7280]">UPI Advance</div>
              <div className="text-xs font-semibold text-[#0A0A0F]">₹5,000 loaded</div>
            </div>
          </div>
        </FloatingCard>

        {/* Activity pulse badge */}
        <div className="absolute top-[76%] right-[22%] expense-float-screen" style={{ animationDelay: "-3s" }}>
          <div className="bg-[#FF5C00] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg shadow-orange-500/30 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            OCR scanning receipt...
          </div>
        </div>
      </div>

      {/* ── Main hero content ──────────── */}
      <div ref={contentRef} className="relative z-20 flex items-center min-h-[100vh] pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">

            {/* Live badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-black/10 bg-white/75 backdrop-blur-md shadow-sm mb-7">
              <div className="flex gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF5C00] animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#7B2FFF] animate-pulse" style={{ animationDelay: "150ms" }} />
                <div className="w-1.5 h-1.5 rounded-full bg-[#00C896] animate-pulse" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="text-xs font-semibold text-[#0A0A0F]/65">
                500K+ employees · 150K+ vendors · ₹12,000 Cr+ processed
              </span>
              <Link href="/customers" className="text-xs font-bold text-[#FF5C00] hover:underline flex items-center gap-1">
                Stories <ArrowRight size={10} />
              </Link>
            </div>

            {/* Headline — reduced size, typewriter word */}
            <h1 className="font-display font-bold leading-[1.06] tracking-tight text-[#0A0A0F]" style={{ fontSize: "clamp(2.5rem, 5.5vw, 4rem)" }}>
              India&apos;s enterprise{" "}
              <br className="hidden sm:block" />
              <span
                style={{
                  background: "linear-gradient(135deg, #FF5C00 0%, #7B2FFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  display: "inline-block",
                  minWidth: "6ch",
                }}
              >
                {displayed}
                <span className="animate-pulse" style={{ WebkitTextFillColor: "#FF5C00", opacity: 0.8 }}>|</span>
              </span>
              <br />
              platform.
            </h1>

            {/* Subheadline */}
            <p className="mt-5 text-base sm:text-lg text-[#6B7280] max-w-xl leading-relaxed">
              Expenses, procurement, accounts payable, travel, and payments — unified on one platform with policy controls, AI automation, and India-ready rails.
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center justify-center bg-[#FF5C00] hover:bg-[#FF7A30] text-white font-semibold py-3 px-7 rounded-full transition-all duration-300 shadow-lg shadow-orange-500/30 text-[15px] gap-2"
              >
                Book a Demo <ArrowRight size={15} />
              </Link>
              <Link
                href="#platform"
                className="inline-flex items-center justify-center bg-white/80 border border-black/12 hover:border-[#FF5C00]/40 hover:bg-white text-[#0A0A0F] font-medium py-3 px-7 rounded-full transition-all duration-300 backdrop-blur-md text-[15px]"
              >
                See the platform
              </Link>
            </div>

            {/* Trust strip */}
            <div className="mt-9 pt-7 border-t border-black/[0.07]">
              <p className="text-[11px] text-[#9CA3AF] font-semibold uppercase tracking-widest mb-3">Used by leading enterprises</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {["🛍️ Bata", "🍫 Haldiram's", "📦 DTDC", "💄 Nykaa", "🏥 Piramal"].map((b) => (
                  <span key={b} className="text-[13px] text-[#0A0A0F]/50 font-semibold">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tickerForward {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes tickerReverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @keyframes ambientShift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(1%, -1.5%) scale(1.02); }
          66% { transform: translate(-1%, 1%) scale(1.01); }
        }
      `}</style>
    </div>
  );
}

export default GalaxyInteractiveHeroSection;
