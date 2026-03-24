"use client";

/**
 * Shared light gradient background for inner pages.
 * (Kept the filename/export to avoid widespread page edits.)
 */
export function SharedDarkBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[rgba(250,250,252,1)]" />
      <div
        className="absolute inset-0 expense-morph-bg opacity-100"
        style={{
          background: `
            radial-gradient(ellipse 105% 85% at 78% 18%, rgba(255, 92, 0, 0.18) 0%, transparent 55%),
            radial-gradient(ellipse 95% 75% at 16% 58%, rgba(123, 47, 255, 0.14) 0%, transparent 55%),
            radial-gradient(ellipse 90% 110% at 52% 82%, rgba(0, 200, 150, 0.11) 0%, transparent 50%)
          `,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.18) 30%, rgba(255,255,255,0.10) 70%, rgba(255,255,255,0.70) 100%)",
        }}
      />
    </div>
  );
}
