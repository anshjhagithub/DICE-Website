"use client";

import { useState } from "react";
import { AnimateInView } from "@/components/shared/AnimateInView";

const FAQ_ITEMS = [
  {
    q: "How does Dice expense management help businesses save time and money?",
    a: "Dice unifies approvals, receipts, and reimbursements in one platform. Multi-layer approvals work across Dice, email, and WhatsApp. AI-powered OCR captures receipts and codes expenses; GPS verifies mileage and fuel. Real-time policy checks and fraud detection reduce manual audits from weeks to a day, so finance teams and employees save time while staying compliant.",
  },
  {
    q: "Can Dice expense software integrate with my accounting system?",
    a: "Yes. Dice integrates with Indian ERPs and accounting systems (Tally, SAP, Zoho, QuickBooks, etc.) so every expense is categorized and synced in real time. No manual data entry or end-of-month reconciliation headaches—just clean, GST-ready financials.",
  },
  {
    q: "How does Dice ensure expense policy compliance?",
    a: "Admins set approval rules, receipt and memo requirements, and spend limits. Dice enforces these automatically and flags or blocks out-of-policy spend. The audit engine reviews expenses against policy with a full audit trail, so you catch non-compliant spend without reviewing every line.",
  },
  {
    q: "Does Dice support employee reimbursements?",
    a: "Yes. Employees submit out-of-pocket expenses via web, mobile, or WhatsApp with a photo of the receipt. Approvals route automatically; once approved, reimbursements are processed to bank accounts. No paper forms or weeks of waiting.",
  },
  {
    q: "How does Dice help track and control employee expenses?",
    a: "Finance teams get real-time visibility into every transaction. Receipts are captured or matched automatically; memos and categories are pre-filled. Decentralized ledgers give complete settlement visibility per user. Dashboards and reports show spend by employee, department, or category so you can control and optimize.",
  },
];

function FAQItem({ question, answer, defaultOpen = false }: { question: string; answer: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/15 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full py-5 flex items-center justify-between text-left font-display font-semibold text-white hover:text-dice-primary transition-colors"
      >
        {question}
        <span className={`ml-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="pb-5 pr-8 text-white/70 leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}

export function ExpenseFAQ() {
  return (
    <section className="relative py-20 lg:py-28 bg-[#0c0c10]/95 backdrop-blur-md border-y border-white/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateInView animation="fade-up" className="text-center mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            FAQ
          </h2>
        </AnimateInView>
        <AnimateInView animation="fade-up" delay={100}>
          <div className="rounded-2xl p-6 lg:p-8 bg-white/5 backdrop-blur-sm border border-white/15 shadow-glow-lg">
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} defaultOpen={i === 0} />
            ))}
          </div>
        </AnimateInView>
      </div>
    </section>
  );
}
