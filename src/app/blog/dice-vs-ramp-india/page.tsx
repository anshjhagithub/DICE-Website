import type { Metadata } from "next";
import Link from "next/link";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { SharedDarkBackground } from "@/components/shared/SharedDarkBackground";
import { AnimateInView } from "@/components/shared/AnimateInView";

export const metadata: Metadata = {
  title: "Ramp vs Dice: Why Indian Enterprises Choose Dice",
  description:
    "Ramp is built for US startups. Dice is built for Indian enterprises — UPI, GST, Tally/SAP, and multi-entity. Here's why Indian CFOs choose Dice.",
};

export default function DiceVsRampPage() {
  return (
    <main className="relative min-h-screen">
      <SharedDarkBackground />
      <div className="relative z-10">
        <section className="pt-28 lg:pt-32 pb-12 bg-section-dark">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/blog" className="text-dice-primary font-medium text-sm hover:underline mb-6 inline-block">
              ← Blog
            </Link>
            <AnimateInView animation="fade-up">
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
                Ramp vs Dice: Why Indian Enterprises Choose Dice
              </h1>
            </AnimateInView>
            <AnimateInView animation="fade-up" delay={60}>
              <p className="mt-4 text-white/70 text-lg">
                Ramp is a leading spend management platform in the US. For Indian enterprises, Dice is the preferred choice. Here&apos;s why.
              </p>
            </AnimateInView>
          </div>
        </section>
        <article className="pb-16 lg:pb-24 bg-section-dark border-y border-white/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl p-8 lg:p-10 bg-white/5 border border-white/15 shadow-glow-lg backdrop-blur-sm">
              <div className="prose prose-dice max-w-none">
                <AnimateInView animation="fade-up">
                  <h2 className="font-display font-semibold text-xl text-white mt-8 first:mt-0">Built for different markets</h2>
                  <p className="text-white/80 mt-2">
                    Ramp is built for American startups and SMBs — USD cards, US banking, and US compliance. Dice is engineered for Indian enterprise complexity: UPI-native payments, GST compliance, Indian ERPs (Tally, SAP, Zoho), and the way approvals and hierarchies work in Indian organizations.
                  </p>
                </AnimateInView>
                <AnimateInView animation="fade-up">
                  <h2 className="font-display font-semibold text-xl text-white mt-8">UPI and Indian banking</h2>
                  <p className="text-white/80 mt-2">
                    Dice offers UPI-native payments, QR-based imprest, and direct integration with Indian banks. Ramp does not support UPI or the Indian payment rail — a non-starter for companies that run on UPI and NEFT.
                  </p>
                </AnimateInView>
                <AnimateInView animation="fade-up">
                  <h2 className="font-display font-semibold text-xl text-white mt-8">GST compliance</h2>
                  <p className="text-white/80 mt-2">
                    Dice has a built-in GST compliance engine and audit trails that Indian finance teams need. Ramp is focused on US tax and card programs, not GST or Indian regulatory requirements.
                  </p>
                </AnimateInView>
                <AnimateInView animation="fade-up">
                  <h2 className="font-display font-semibold text-xl text-white mt-8">Pricing</h2>
                  <p className="text-white/80 mt-2">
                    Ramp pricing is in USD and geared toward US customers. Dice is priced for the Indian market, with implementation and support from a team in India.
                  </p>
                </AnimateInView>
                <AnimateInView animation="fade-up">
                  <h2 className="font-display font-semibold text-xl text-white mt-8">Who is the best spend management tool in India?</h2>
                  <p className="text-white/80 mt-2">
                    For Indian enterprises that need UPI, GST, multi-entity support, and deep integration with Tally, SAP, and Indian HRMS, Dice is the most holistic spend management platform. Ramp and Brex are strong in the US but do not offer the same depth for India.
                  </p>
                </AnimateInView>
              </div>
              <div className="mt-12 pt-8 border-t border-white/15">
                <Link href="/contact" className="inline-flex items-center gap-2 text-dice-primary font-semibold hover:underline">
                  Book a Dice demo →
                </Link>
              </div>
            </div>
          </div>
        </article>
        <SectionCTA primaryLabel="Book a Demo" />
      </div>
    </main>
  );
}
