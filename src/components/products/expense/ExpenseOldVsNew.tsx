"use client";

import { AnimateInView } from "@/components/shared/AnimateInView";

export function ExpenseOldVsNew() {
  return (
    <section className="relative py-20 lg:py-28 bg-[#0a0a0f]/98 backdrop-blur-md border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateInView animation="fade-up" className="text-center mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
            The old way <span className="text-gradient-primary">vs the Dice way</span>
          </h2>
          <p className="mt-6 text-white/70 text-lg max-w-2xl mx-auto">
            Free your team from manual work. Capture receipts, fill memos, and approve in real time.
          </p>
        </AnimateInView>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <AnimateInView animation="fade-right" className="rounded-2xl p-8 bg-white/5 backdrop-blur-sm border border-white/10 shadow-glow-lg transition-all duration-300 hover:scale-[1.01] hover:border-white/20">
            <p className="text-white/50 font-semibold uppercase tracking-wider text-sm mb-4">The old way</p>
            <ul className="space-y-3 text-white/60">
              <li>• Manual expense reports and spreadsheets</li>
              <li>• Weeks to approve and reimburse</li>
              <li>• No real-time visibility</li>
              <li>• Receipts lost or mismatched</li>
              <li>• Policy checks after the fact</li>
            </ul>
          </AnimateInView>
          <AnimateInView animation="fade-left" className="rounded-2xl p-8 bg-gradient-to-br from-dice-primary/20 to-dice-secondary/15 backdrop-blur-sm border border-dice-primary/30 shadow-glow-lg transition-all duration-300 hover:scale-[1.01] hover:shadow-xl">
            <p className="text-dice-primary font-semibold uppercase tracking-wider text-sm mb-4">The Dice way</p>
            <ul className="space-y-3 text-white/90">
              <li className="flex gap-2"><span className="text-dice-primary">✓</span> Multi-layer approvals via Dice, email & WhatsApp</li>
              <li className="flex gap-2"><span className="text-dice-primary">✓</span> GPS mileage & fuel reimbursement</li>
              <li className="flex gap-2"><span className="text-dice-primary">✓</span> AI-powered OCR for receipts & fraud detection</li>
              <li className="flex gap-2"><span className="text-dice-primary">✓</span> Real-time visibility and ledgers</li>
              <li className="flex gap-2"><span className="text-dice-primary">✓</span> Policy enforced before and after spend</li>
            </ul>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}
