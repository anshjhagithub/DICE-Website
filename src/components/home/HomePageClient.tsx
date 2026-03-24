"use client";

import { EnhancedHeroSection } from "@/components/home/EnhancedHeroSection";
import { LightHeroSecondarySection } from "@/components/home/LightHeroSecondarySection";
import { LightTrustedBy } from "@/components/home/LightTrustedBy";
import { EnhancedShowcaseSection } from "@/components/home/EnhancedShowcaseSection";
import { LightProductTabs } from "@/components/home/LightProductTabs";
import { LightAIAgentsSection } from "@/components/home/LightAIAgentsSection";
import { LightHowItWorks } from "@/components/home/LightHowItWorks";
import { EnhancedStatsSection } from "@/components/home/EnhancedStatsSection";
import { LightCompetitorComparison } from "@/components/home/LightCompetitorComparison";
import { LightTestimonials } from "@/components/home/LightTestimonials";
import { LightIntegrationsGrid } from "@/components/home/LightIntegrationsGrid";
import { LightCTABanner } from "@/components/home/LightCTABanner";
import { TimelineProgress } from "@/components/home/TimelineProgress";

export function HomePageClient() {
  return (
    <div className="bg-white">
      <TimelineProgress />
      <section id="hero">
        <EnhancedHeroSection />
      </section>
      <section id="capabilities">
        <LightHeroSecondarySection />
      </section>
      <section id="trusted">
        <LightTrustedBy />
      </section>
      <section id="showcase">
        <EnhancedShowcaseSection />
      </section>
      <section id="products">
        <LightProductTabs />
      </section>
      <section id="ai">
        <LightAIAgentsSection />
      </section>
      <section id="how">
        <LightHowItWorks />
      </section>
      <section id="stats">
        <EnhancedStatsSection />
      </section>
      <section id="comparison">
        <LightCompetitorComparison />
      </section>
      <section id="testimonials">
        <LightTestimonials />
      </section>
      <section id="integrations">
        <LightIntegrationsGrid />
      </section>
      <section id="cta">
        <LightCTABanner />
      </section>
    </div>
  );
}
