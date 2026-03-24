import type { Metadata } from "next";
import { ExpensePageWrapper } from "@/components/products/expense/ExpensePageWrapper";
import { ExpenseHero } from "@/components/products/expense/ExpenseHero";
import { ExpenseManageCycle } from "@/components/products/expense/ExpenseManageCycle";
import { ExpenseOldVsNew } from "@/components/products/expense/ExpenseOldVsNew";
import { ExpenseCorporateCards } from "@/components/products/expense/ExpenseCorporateCards";
import { ExpenseTestimonial } from "@/components/products/expense/ExpenseTestimonial";
import { ExpenseFAQ } from "@/components/products/expense/ExpenseFAQ";
import { ExpenseCTA } from "@/components/products/expense/ExpenseCTA";
import { ExpenseMedia } from "@/components/products/expense/ExpenseMedia";
import { ProductSubNav } from "@/components/shared/ProductSubNav";

export const metadata: Metadata = {
  title: "Expense Management",
  description:
    "Frictionless expense management with end-to-end visibility, GPS mileage, AI OCR receipts, and policy compliance. Built for Indian enterprises.",
  openGraph: {
    title: "Expense Management | Dice",
    description: "Easy expense management with end-to-end visibility, quicker approvals, and opportunities to save big.",
  },
};

export default function ExpenseProductPage() {
  return (
    <ExpensePageWrapper>
      <ProductSubNav />
      <ExpenseHero />
      <ExpenseManageCycle />
      <ExpenseOldVsNew />
      
      {/* Enhanced Mileage tracking section with integrated media */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-br from-section-light via-section-slate to-section-white border-y border-dice-border">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/3 via-transparent to-dice-accent/3 animate-gradient-drift" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dice-primary/5 rounded-full blur-3xl animate-float-blob" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
            <div className="relative w-full">
              <div className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-dice-border/20 shadow-2xl bg-gradient-to-br from-dice-accent/5 via-dice-primary/5 to-dice-secondary/5 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/10 to-transparent" />
                <ExpenseMedia
                  imagePath="/images/expense/mileage.jpg"
                  alt="Mileage tracking"
                  placeholderLabel="GPS mileage tracking interface"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <span className="inline-block px-3 py-1.5 rounded-full bg-dice-primary/20 text-dice-primary text-sm font-semibold mb-4 border border-dice-primary/30 animate-pop-in opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: "400ms" }}>
                GPS Tracking
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-dice-black">
                Mileage tracking and fuel compensations
              </h2>
              <p className="mt-6 text-dice-muted text-lg leading-relaxed">
                Track and log every mile with GPS and reimburse daily fuel expense. No more manual logs or disputes—Dice captures distance and applies your policy automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced AI OCR section with integrated media */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-br from-section-slate via-section-light to-section-white border-y border-dice-border">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-accent/3 via-transparent to-dice-secondary/3 animate-gradient-drift" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-dice-accent/5 rounded-full blur-3xl animate-float-blob" style={{ animationDelay: "-4s" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
            <div className="lg:order-2">
              <div className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-dice-border/20 shadow-2xl bg-gradient-to-br from-dice-accent/5 via-dice-primary/5 to-dice-secondary/5 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/10 to-transparent" />
                <ExpenseMedia
                  imagePath="/images/expense/receipts-ocr.jpg"
                  alt="AI OCR receipts"
                  placeholderLabel="AI-powered receipt scanning"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="lg:order-1">
              <span className="inline-block px-3 py-1.5 rounded-full bg-dice-primary/20 text-dice-primary text-sm font-semibold mb-4 border border-dice-primary/30 animate-pop-in opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: "400ms" }}>
                AI-powered
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-dice-black">
                Read receipts intelligently
              </h2>
              <p className="mt-6 text-dice-muted text-lg leading-relaxed">
                Save effort and time with automatic data capture using AI-powered OCR. Receipts are read, categorized, and matched to transactions so employees and finance stay in sync.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Ledgers section with integrated media */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-br from-section-light via-section-slate to-section-white border-y border-dice-border">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-secondary/3 via-transparent to-dice-primary/3 animate-gradient-drift" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-dice-secondary/5 rounded-full blur-3xl animate-float-blob" style={{ animationDelay: "-2s" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
            <div className="relative w-full">
              <div className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-dice-border/20 shadow-2xl bg-gradient-to-br from-dice-accent/5 via-dice-primary/5 to-dice-secondary/5 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/10 to-transparent" />
                <ExpenseMedia
                  imagePath="/images/expense/ledgers.jpg"
                  alt="Ledgers visibility"
                  placeholderLabel="Decentralized ledgers dashboard"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-dice-black">
                Enhance visibility with ledgers
              </h2>
              <p className="mt-6 text-dice-muted text-lg leading-relaxed">
                Ensure complete visibility of settlements with decentralized ledgers for every user. See who spent what, where, and how it maps to budgets and cost centers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Audits section with integrated media */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-br from-section-slate via-section-light to-section-white border-y border-dice-border">
        <div className="absolute inset-0 bg-gradient-to-br from-dice-primary/3 via-transparent to-dice-accent/3 animate-gradient-drift" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-dice-primary/5 rounded-full blur-3xl animate-float-blob" style={{ animationDelay: "-6s" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-20 items-center">
            <div className="lg:order-2">
              <div className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-dice-border/20 shadow-2xl bg-gradient-to-br from-dice-accent/5 via-dice-primary/5 to-dice-secondary/5 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/10 to-transparent" />
                <ExpenseMedia
                  imagePath="/images/expense/audits.jpg"
                  alt="Audits and reimbursements"
                  placeholderLabel="Real-time audit dashboard"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="lg:order-1">
              <span className="inline-block px-3 py-1.5 rounded-full bg-dice-primary/20 text-dice-primary text-sm font-semibold mb-4 border border-dice-primary/30 animate-pop-in opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: "400ms" }}>
                Fraud Detection
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-dice-black">
                Effortless audits and reimbursements
              </h2>
              <p className="mt-6 text-dice-muted text-lg leading-relaxed">
                Real-time audits against policies with intelligent duplicity and fraud detection. Approve with confidence and process reimbursements without the paperwork.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ExpenseCorporateCards />
      <ExpenseTestimonial />
      <ExpenseFAQ />
      <ExpenseCTA />
    </ExpensePageWrapper>
  );
}
