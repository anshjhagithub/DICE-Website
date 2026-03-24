"use client";

import { AnimateInView } from "@/components/shared/AnimateInView";
import { StaggerInView } from "@/components/shared/StaggerInView";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";

const FEATURES = [
  { title: "Multi-layer approvals", desc: "Across Dice, email, and WhatsApp", icon: "✓" },
  { title: "Mileage & fuel", desc: "GPS tracking and daily reimbursement", icon: "✓" },
  { title: "AI-powered OCR", desc: "Automatic receipt capture", icon: "✓" },
  { title: "Decentralized ledgers", desc: "Settlement visibility for every user", icon: "✓" },
  { title: "Real-time audits", desc: "Policy checks, duplicity & fraud detection", icon: "✓" },
  { title: "Corporate cards", desc: "Integrated cards and cashback", icon: "✓" },
];

type ExpenseManageCycleProps = {
  /** Optional: e.g. /images/expense/manage-cycle.mp4 */
  videoPath?: string;
};

export function ExpenseManageCycle({ videoPath }: ExpenseManageCycleProps) {
  return (
    <section id="how-it-works" className="relative py-20 lg:py-28 bg-[#0c0c10]/95 backdrop-blur-md border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateInView animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
            <span className="text-gradient-primary">Manage entire</span> cycle
          </h2>
          <p className="mt-6 text-white/70 text-lg">
            Enable multi-layered approvals and notifications across the Dice ecosystem, email, and WhatsApp.
          </p>
        </AnimateInView>
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
          <AnimateInView animation="fade-left" className="relative w-full aspect-video min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-white/15 shadow-glow-lg expense-ken-burns bg-white/5">
            <ExpenseMedia
              imagePath="/images/expense/manage-cycle.jpg"
              videoPath={videoPath}
              alt="Manage entire expense cycle"
              placeholderLabel="/images/expense/manage-cycle.jpg or .mp4"
            />
          </AnimateInView>
          <StaggerInView className="grid sm:grid-cols-2 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex gap-4 py-4 sm:py-5">
                <span className="shrink-0 w-8 h-8 rounded-lg bg-dice-primary/20 text-dice-primary flex items-center justify-center font-bold text-sm">{f.icon}</span>
                <div>
                  <h3 className="font-display font-semibold text-white">{f.title}</h3>
                  <p className="text-white/60 text-sm mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </StaggerInView>
        </div>
      </div>
    </section>
  );
}
