"use client";

import { ExpenseScrollBackground } from "@/components/products/expense/ExpenseScrollBackground";

export function ExpensePageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-[#0c0c10]">
      <ExpenseScrollBackground />
      <div className="relative z-10 pt-0">
        {children}
      </div>
    </div>
  );
}
