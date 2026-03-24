"use client";

/**
 * Dark, visually stunning expense page background:
 * - Dark base with strong morphing gradient glows
 * - Moving picture strips (dark glass + accent glows)
 * - Floating screens (dark glass)
 */
export function ExpenseScrollBackground() {
  const strip1Frames = [
    { label: "Receipts", icon: "🧾", gradient: "from-dice-primary/30 to-orange-500/20" },
    { label: "Approvals", icon: "✓", gradient: "from-dice-accent/30 to-teal-500/20" },
    { label: "Mileage", icon: "🛣", gradient: "from-blue-500/25 to-indigo-500/20" },
    { label: "Ledgers", icon: "📒", gradient: "from-dice-secondary/30 to-purple-500/20" },
    { label: "Cards", icon: "💳", gradient: "from-rose-500/20 to-pink-500/20" },
    { label: "Reports", icon: "📊", gradient: "from-cyan-500/25 to-sky-500/20" },
  ];

  const strip2Frames = [
    { gradient: "from-dice-primary/25 to-dice-secondary/20", w: "w-48", h: "h-28" },
    { gradient: "from-dice-accent/25 to-emerald-500/20", w: "w-40", h: "h-32" },
    { gradient: "from-amber-500/20 to-orange-500/15", w: "w-44", h: "h-24" },
    { gradient: "from-white/10 to-white/5", w: "w-52", h: "h-28" },
    { gradient: "from-dice-secondary/20 to-violet-500/15", w: "w-36", h: "h-36" },
    { gradient: "from-dice-primary/20 to-amber-500/15", w: "w-44", h: "h-28" },
  ];

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden
    >
      {/* 1. Dark base + strong morphing gradient glows */}
      <div className="absolute inset-0 bg-[#0c0c10]" />
      <div
        className="absolute inset-0 expense-morph-bg opacity-100"
        style={{
          background: `
            radial-gradient(ellipse 100% 80% at 80% 20%, rgba(255, 92, 0, 0.35) 0%, transparent 50%),
            radial-gradient(ellipse 90% 70% at 15% 60%, rgba(123, 47, 255, 0.28) 0%, transparent 50%),
            radial-gradient(ellipse 80% 100% at 50% 80%, rgba(0, 200, 150, 0.2) 0%, transparent 45%)
          `,
        }}
      />

      {/* 2. Moving strip – top row */}
      <div className="absolute top-[8%] left-0 w-full overflow-hidden">
        <div className="flex w-max gap-6 expense-strip-left">
          {[...strip1Frames, ...strip1Frames].map((frame, i) => (
            <div
              key={i}
              className={`flex-shrink-0 rounded-2xl border border-white/15 bg-gradient-to-br ${frame.gradient} shadow-xl backdrop-blur-md overflow-hidden`}
              style={{ width: "clamp(140px, 18vw, 220px)", aspectRatio: "4/3" }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                <span className="text-3xl sm:text-4xl mb-1">{frame.icon}</span>
                <span className="text-xs font-semibold text-white/90">{frame.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Moving strip – middle row */}
      <div className="absolute top-[42%] left-0 w-full overflow-hidden">
        <div className="flex w-max gap-8 expense-strip-right">
          {[...strip2Frames, ...strip2Frames].map((frame, i) => (
            <div
              key={i}
              className={`flex-shrink-0 rounded-xl border border-white/10 bg-gradient-to-br ${frame.gradient} shadow-lg backdrop-blur-sm ${frame.w} ${frame.h}`}
              style={{ minWidth: "160px" }}
            />
          ))}
        </div>
      </div>

      {/* 3b. Dice-related strip – spend/dashboard visuals (right to left) */}
      <div className="absolute top-[58%] left-0 w-full overflow-hidden">
        <div className="flex w-max gap-4 expense-strip-right" style={{ animationDuration: "50s" }}>
          {[
            { label: "Dashboard", icon: "📈", gradient: "from-dice-primary/25 to-orange-500/15" },
            { label: "Invoice", icon: "📄", gradient: "from-dice-secondary/25 to-purple-500/15" },
            { label: "Expense", icon: "🧾", gradient: "from-dice-accent/25 to-teal-500/15" },
            { label: "Payment", icon: "💳", gradient: "from-amber-500/20 to-dice-primary/15" },
            { label: "Analytics", icon: "📊", gradient: "from-cyan-500/20 to-blue-500/15" },
            { label: "Ledger", icon: "📒", gradient: "from-violet-500/20 to-dice-secondary/15" },
            { label: "Dashboard", icon: "📈", gradient: "from-dice-primary/25 to-orange-500/15" },
            { label: "Invoice", icon: "📄", gradient: "from-dice-secondary/25 to-purple-500/15" },
            { label: "Expense", icon: "🧾", gradient: "from-dice-accent/25 to-teal-500/15" },
            { label: "Payment", icon: "💳", gradient: "from-amber-500/20 to-dice-primary/15" },
            { label: "Analytics", icon: "📊", gradient: "from-cyan-500/20 to-blue-500/15" },
            { label: "Ledger", icon: "📒", gradient: "from-violet-500/20 to-dice-secondary/15" },
          ].map((frame, i) => (
            <div
              key={i}
              className="flex-shrink-0 rounded-xl border border-white/15 shadow-xl bg-white/5 backdrop-blur-sm overflow-hidden flex flex-col items-center justify-center p-4"
              style={{ width: "clamp(120px, 14vw, 180px)", aspectRatio: "4/3" }}
            >
              <span className="text-2xl sm:text-3xl mb-1">{frame.icon}</span>
              <span className="text-xs font-semibold text-white/90">{frame.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Receipt strip */}
      <div className="absolute top-[72%] left-0 w-full overflow-hidden">
        <div className="flex w-max gap-5 expense-strip-left" style={{ animationDuration: "60s" }}>
          {[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="flex-shrink-0 rounded-lg bg-white/10 border border-white/15 shadow-lg backdrop-blur-sm overflow-hidden"
              style={{ width: "clamp(100px, 12vw, 160px)", aspectRatio: "3/4" }}
            >
              <div className="h-2 bg-dice-primary/50" />
              <div className="p-2 space-y-1">
                <div className="h-1.5 w-3/4 rounded bg-white/20" />
                <div className="h-1 w-1/2 rounded bg-white/15" />
                <div className="h-1 w-2/3 rounded bg-white/15" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Floating screens – dark glass */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="expense-float-screen absolute top-[18%] right-[8%] w-[min(280px,35vw)] aspect-video rounded-2xl border border-white/20 bg-white/5 shadow-2xl backdrop-blur-md hidden sm:block" />
        <div className="expense-float-screen expense-float-screen-2 absolute bottom-[25%] left-[5%] w-[min(220px,28vw)] aspect-[4/3] rounded-xl border border-white/15 bg-dice-primary/10 shadow-xl backdrop-blur-sm hidden md:block" />
        <div className="expense-float-screen expense-float-screen-3 absolute top-[55%] right-[12%] w-[min(180px,22vw)] aspect-square rounded-2xl border border-white/15 bg-white/5 shadow-xl backdrop-blur-sm hidden lg:block" />
        <div className="expense-float-screen expense-float-screen-4 absolute bottom-[35%] right-[25%] w-[min(200px,24vw)] aspect-video rounded-xl border border-white/10 bg-dice-accent/10 shadow-lg backdrop-blur-sm hidden xl:block" />
      </div>

      {/* 6. Dark vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(12,12,16,0.7) 0%, transparent 22%, transparent 78%, rgba(12,12,16,0.6) 100%)",
        }}
      />
    </div>
  );
}
