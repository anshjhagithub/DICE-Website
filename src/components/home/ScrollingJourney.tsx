"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Zap, Users, Globe, TrendingUp } from "lucide-react";

const JOURNEY_SECTIONS = [
  {
    id: "connect",
    title: "Connect Everything",
    description: "Integrate with your ERP, HRMS, and banking in hours.",
    icon: Globe,
    color: "from-blue-500 to-cyan-500",
    bg: "bg-gradient-to-br from-blue-900/20 to-cyan-900/20",
    animation: "float"
  },
  {
    id: "configure",
    title: "Configure Policies",
    description: "Set no-code policies, approval chains, and budgets.",
    icon: Shield,
    color: "from-purple-500 to-pink-500",
    bg: "bg-gradient-to-br from-purple-900/20 to-pink-900/20",
    animation: "pulse"
  },
  {
    id: "control",
    title: "Control Spend",
    description: "Every rupee tracked in real time, compliance automated.",
    icon: TrendingUp,
    color: "from-orange-500 to-red-500",
    bg: "bg-gradient-to-br from-orange-900/20 to-red-900/20",
    animation: "rotate"
  },
  {
    id: "automate",
    title: "AI Automation",
    description: "Smart categorization, anomaly detection, and insights.",
    icon: Zap,
    color: "from-green-500 to-emerald-500",
    bg: "bg-gradient-to-br from-green-900/20 to-emerald-900/20",
    animation: "scale"
  },
  {
    id: "collaborate",
    title: "Team Collaboration",
    description: "Seamless workflows across finance, operations, and leadership.",
    icon: Users,
    color: "from-indigo-500 to-blue-500",
    bg: "bg-gradient-to-br from-indigo-900/20 to-blue-900/20",
    animation: "slide"
  }
];

export function ScrollingJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      const sectionIndex = Math.floor(latest * JOURNEY_SECTIONS.length);
      setCurrentSection(Math.min(sectionIndex, JOURNEY_SECTIONS.length - 1));
    });
  }, [scrollYProgress]);

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      
      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* Journey Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        {JOURNEY_SECTIONS.map((section, index) => (
          <JourneySection
            key={section.id}
            section={section}
            index={index}
            isActive={index === currentSection}
            scrollProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Progress Indicator */}
      <ProgressIndicator sections={JOURNEY_SECTIONS} currentSection={currentSection} />
    </section>
  );
}

function JourneySection({ section, index, isActive, scrollProgress }: {
  section: typeof JOURNEY_SECTIONS[0];
  index: number;
  isActive: boolean;
  scrollProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const Icon = section.icon;
  const sectionProgress = useTransform(
    scrollProgress,
    [index / JOURNEY_SECTIONS.length, (index + 1) / JOURNEY_SECTIONS.length],
    [0, 1]
  );

  const translateY = useTransform(sectionProgress, [0, 1], [50, 0]);
  const scale = useTransform(sectionProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(sectionProgress, [0, 0.2, 1], [0, 1, 1]);

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center"
      style={{
        opacity,
        y: translateY,
        scale
      }}
    >
      <div className={`w-full max-w-6xl ${section.bg} rounded-3xl p-12 backdrop-blur-sm border border-white/20`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isActive ? 1 : 0.5, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r ${section.color} text-white font-semibold`}>
              <Icon className="w-5 h-5" />
              <span>{section.title}</span>
            </div>
            
            <motion.h2
              className="text-5xl lg:text-7xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isActive ? 1 : 0.3, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {section.title}
            </motion.h2>
            
            <motion.p
              className="text-xl text-white/80 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isActive ? 1 : 0.5, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {section.description}
            </motion.p>
            
            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isActive ? 1 : 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform">
                Learn More
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all">
                See Demo
              </button>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isActive ? 1 : 0.3, scale: isActive ? 1 : 0.9 }}
            transition={{ duration: 1 }}
          >
            <div className="relative">
              {/* Animated Background Circles */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-full blur-3xl"></div>
              
              {/* Main Visual */}
              <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="bg-white/20 rounded-lg p-4"
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    >
                      <div className="h-4 bg-white/30 rounded mb-2"></div>
                      <div className="h-2 bg-white/50 rounded w-3/4"></div>
                    </motion.div>
                  ))}
                </div>
                
                {/* Floating Elements */}
                <FloatingElements />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

function FloatingElements() {
  return (
    <div className="absolute -top-4 -right-4">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg"
          style={{
            left: `${i * 20}px`,
            top: `${i * 15}px`
          }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

function ProgressIndicator({ sections, currentSection }: {
  sections: typeof JOURNEY_SECTIONS;
  currentSection: number;
}) {
  return (
    <div className="fixed top-1/2 right-8 transform -translate-y-1/2 z-50">
      <div className="space-y-3">
        {sections.map((section, index) => (
          <button
            key={section.id}
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              index === currentSection
                ? 'bg-white border-white scale-125'
                : 'bg-transparent border-white/30 hover:border-white/60'
            }`}
            onClick={() => {}}
          />
        ))}
      </div>
    </div>
  );
}