"use client";

import { HomePageClient } from "@/components/home/HomePageClient";
import { AiOnboardingChat } from "@/components/home/AiOnboardingChat";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Gridlines Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-grid-pattern"></div>
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-60 animate-float-dot"></div>
        <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-white rounded-full opacity-40 animate-float-dot-slow"></div>
        <div className="absolute bottom-1/4 left-3/4 w-2 h-2 bg-white rounded-full opacity-50 animate-float-dot-reverse"></div>
      </div>

      {/* Redesigned Homepage */}
      <div className="relative z-10">
        <HomePageClient />
      </div>

      {/* AI Onboarding Chat */}
      <div className="relative z-120">
        <AiOnboardingChat />
      </div>
    </div>
  );
}

