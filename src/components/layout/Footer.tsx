import Link from "next/link";

const products = [
  { href: "/products/expense", label: "Expense" },
  { href: "/products/procurement", label: "Procurement" },
  { href: "/products/accounts-payable", label: "Accounts Payable" },
  { href: "/products/travel", label: "Travel" },
  { href: "/products/payments", label: "Bill Payments" },
  { href: "/products/imprest-payments", label: "Imprest Payments" },
];

const solutions = [
  { href: "/solutions/finance-teams", label: "Finance Teams" },
  { href: "/solutions/enterprises", label: "Enterprises" },
  { href: "/solutions/manufacturing", label: "Manufacturing" },
  { href: "/solutions/fmcg", label: "FMCG & Retail" },
];

const company = [
  { href: "/about", label: "About" },
  { href: "/customers", label: "Customers" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Careers" },
];

const resources = [
  { href: "/integrations", label: "Integrations" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0A0A0F] text-white">
      {/* Graphic background for footer */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large radial glows */}
        <div
          className="absolute top-0 left-[10%] w-[500px] h-[300px] rounded-full opacity-25"
          style={{ background: "radial-gradient(ellipse at center, #FF5C00 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute top-0 right-[5%] w-[400px] h-[250px] rounded-full opacity-15"
          style={{ background: "radial-gradient(ellipse at center, #7B2FFF 0%, transparent 70%)", filter: "blur(80px)" }}
        />
        <div
          className="absolute bottom-0 left-[40%] w-[350px] h-[200px] rounded-full opacity-10"
          style={{ background: "radial-gradient(ellipse at center, #00C896 0%, transparent 70%)", filter: "blur(70px)" }}
        />
        {/* Fine dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Top separator line glow */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 lg:pt-20 lg:pb-10">
        {/* Top: logo + tagline */}
        <div className="mb-14">
          <Link href="/" className="inline-flex items-baseline gap-1.5">
            <span className="font-display font-bold text-2xl text-white">Dice</span>
            <span className="text-white/40 text-sm">.tech</span>
          </Link>
          <p className="mt-2 text-white/50 text-sm max-w-xs">
            India&apos;s most holistic corporate spend platform.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {[
            { heading: "Products", items: products },
            { heading: "Solutions", items: solutions },
            { heading: "Company", items: company },
            { heading: "Resources", items: resources },
          ].map(({ heading, items }) => (
            <div key={heading}>
              <h3 className="font-semibold text-xs uppercase tracking-widest text-white/40 mb-5">
                {heading}
              </h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-white/60 hover:text-white text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-white/40 text-sm" suppressHydrationWarning>
            © {new Date().getFullYear()} Dice Enterprises Pvt Ltd. All rights reserved.
          </span>

          {/* Security badges */}
          <div className="flex items-center gap-4">
            {["SOC 2", "ISO 27001", "GDPR"].map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 rounded-md border border-white/15 text-white/50 text-[10px] font-semibold tracking-wide"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/company/dicetech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://x.com/dicetech_hq"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white transition-colors"
              aria-label="X"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
