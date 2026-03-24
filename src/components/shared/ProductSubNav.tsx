"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PRODUCTS = [
  { href: "/products/expense", label: "Expense" },
  { href: "/products/procurement", label: "Procurement" },
  { href: "/products/accounts-payable", label: "Accounts Payable" },
  { href: "/products/travel", label: "Travel" },
  { href: "/products/payments", label: "Bill Payments" },
  { href: "/products/imprest-payments", label: "Imprest" },
];

export function ProductSubNav() {
  const pathname = usePathname();

  return (
    <div className="sticky top-16 z-40 bg-white/90 backdrop-blur-xl border-b border-dice-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1">
          {PRODUCTS.map((p) => {
            const isActive = pathname === p.href || pathname.startsWith(p.href + "/");
            return (
              <Link
                key={p.href}
                href={p.href}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-dice-primary text-white shadow-sm"
                    : "text-dice-text hover:text-dice-primary hover:bg-dice-primary/8"
                }`}
              >
                {p.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
