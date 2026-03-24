"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navProducts = [
  { href: "/products/expense", label: "Expense" },
  { href: "/products/procurement", label: "Procurement" },
  { href: "/products/accounts-payable", label: "Accounts Payable" },
  { href: "/products/travel", label: "Travel" },
  { href: "/products/payments", label: "Bill Payments" },
  { href: "/products/imprest-payments", label: "Imprest Payments" },
];

const navSolutions = [
  { href: "/solutions/finance-teams", label: "Finance Teams" },
  { href: "/solutions/enterprises", label: "Enterprises" },
  { href: "/solutions/manufacturing", label: "Manufacturing" },
  { href: "/solutions/fmcg", label: "FMCG & Retail" },
];

const navLinks = [
  { href: "/integrations", label: "Integrations" },
  { href: "/customers", label: "Customers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm"
          : "bg-white/80 backdrop-blur-xl border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display font-bold text-xl text-gray-900">
              Dice
            </span>
            <span className="text-gray-500 text-sm hidden sm:inline">.tech</span>
          </Link>

          {/* Desktop center nav */}
          <div className="hidden lg:flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button className="px-4 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors rounded-lg nav-link-hover pb-2">
                Products
              </button>
              {productsOpen && (
                <div className="absolute top-full left-0 pt-2 w-56 opacity-100 transition-opacity duration-200">
                  <div className="rounded-xl py-2 shadow-lg bg-white border border-gray-200">
                    {navProducts.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div
              className="relative"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button className="px-4 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors rounded-lg nav-link-hover pb-2">
                Solutions
              </button>
              {solutionsOpen && (
                <div className="absolute top-full left-0 pt-2 w-52 opacity-100 transition-opacity duration-200">
                  <div className="rounded-xl py-2 shadow-lg bg-white border border-gray-200">
                    {navSolutions.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors rounded-lg nav-link-hover pb-2"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="px-4 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/contact"
              className="btn-primary inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800"
            >
              Book a Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden overflow-hidden border-t border-gray-200 bg-white">
            <div className="py-4 space-y-1">
              <div className="px-4 py-2 text-gray-500 text-xs font-semibold uppercase tracking-wider">
                Products
              </div>
              {navProducts.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-4 py-2 text-gray-500 text-xs font-semibold uppercase tracking-wider mt-4">
                Solutions
              </div>
              {navSolutions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                >
                  {item.label}
                </Link>
              ))}
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 px-4 border-t border-gray-200">
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full text-center py-3 rounded-lg text-gray-700 font-medium"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full text-center py-3 rounded-lg bg-gray-900 text-white font-semibold"
                  >
                    Book a Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
