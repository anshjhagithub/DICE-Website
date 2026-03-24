"use client";

import { useState } from "react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionCTA } from "@/components/shared/SectionCTA";
import { SharedDarkBackground } from "@/components/shared/SharedDarkBackground";
import { AnimateInView } from "@/components/shared/AnimateInView";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "input-ring w-full px-4 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/40 focus:ring-2 focus:ring-dice-primary/50 focus:border-dice-primary outline-none transition-shadow";

  if (submitted) {
    return (
      <main className="relative min-h-screen min-h-[60vh] flex flex-col">
        <SharedDarkBackground />
        <div className="relative z-10 flex-1 flex flex-col">
          <PageHero title="Thank you" description="We'll be in touch shortly to schedule your demo." variant="dark" />
          <section className="flex-1 flex items-center justify-center py-16 bg-section-dark">
            <AnimateInView animation="scale-in" className="text-center">
              <div className="w-20 h-20 rounded-full bg-dice-accent/20 flex items-center justify-center mx-auto mb-6">
                <span className="text-dice-accent text-3xl">✓</span>
              </div>
              <p className="text-white/70">We&apos;ll reach out within 24 hours.</p>
            </AnimateInView>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen">
      <SharedDarkBackground />
      <div className="relative z-10">
        <PageHero
          title="Book a Demo"
          description="Get a personalized walkthrough of Dice. We'll reach out within 24 hours."
          variant="dark"
        />
        <section className="py-16 lg:py-24 bg-section-dark border-y border-white/10">
          <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateInView animation="fade-up" className="rounded-2xl p-8 lg:p-10 bg-white/5 border border-white/15 shadow-glow-lg hover-lift backdrop-blur-sm">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-1">Name</label>
                  <input id="name" name="name" type="text" required className={inputClass} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-white/90 mb-1">Company</label>
                  <input id="company" name="company" type="text" required className={inputClass} placeholder="Company name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-1">Work Email</label>
                  <input id="email" name="email" type="email" required className={inputClass} placeholder="you@company.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-white/90 mb-1">Phone</label>
                  <input id="phone" name="phone" type="tel" className={inputClass} placeholder="+91" />
                </div>
                <div>
                  <label htmlFor="size" className="block text-sm font-medium text-white/90 mb-1">Company Size</label>
                  <select id="size" name="size" className={inputClass}>
                    <option value="">Select</option>
                    <option value="1-50">1-50</option>
                    <option value="51-200">51-200</option>
                    <option value="201-1000">201-1000</option>
                    <option value="1000+">1000+</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/90 mb-1">Message</label>
                  <textarea id="message" name="message" rows={4} className={inputClass + " resize-none"} placeholder="What are you looking to solve?" />
                </div>
                <button type="submit" className="btn-primary w-full py-3.5 rounded-xl bg-dice-primary text-white font-semibold shadow-lg">
                  Request Demo
                </button>
              </form>
            </AnimateInView>
          </div>
        </section>
        <SectionCTA />
      </div>
    </main>
  );
}
