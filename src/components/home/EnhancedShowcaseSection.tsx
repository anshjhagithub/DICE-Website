"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight, Play, Shield, Zap, Globe, Users } from "lucide-react";
import { useRef } from "react";

const showcaseItems = [
  {
    title: "AI-Powered Automation",
    description: "Intelligent spend categorization and fraud detection using advanced machine learning",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1551285801-5d7d4b8b7b3?w=400&q=80",
    features: ["Auto-categorization", "Fraud detection", "Real-time alerts"]
  },
  {
    title: "Global Vendor Network",
    description: "Connect with 150K+ verified vendors across 50+ countries with automated compliance",
    icon: Globe,
    image: "https://images.unsplash.com/photo-1460925859211-0ab152a82a5a?w=400&q=80",
    features: ["150K+ vendors", "50+ countries", "Automated compliance"]
  },
  {
    title: "Enterprise Security",
    description: "Bank-grade security with SOC 2 compliance and end-to-end encryption",
    icon: Shield,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&q=80",
    features: ["SOC 2 compliant", "End-to-end encryption", "24/7 monitoring"]
  },
  {
    title: "Team Collaboration",
    description: "Seamless workflow management for teams of any size with role-based access",
    icon: Users,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80",
    features: ["Role-based access", "Real-time sync", "Mobile app"]
  }
];

export function EnhancedShowcaseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const ShowcaseCard = ({ item, index }: { item: typeof showcaseItems[0]; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 45 }}
      animate={{ 
        opacity: isInView ? 1 : 0, 
        y: 0, 
        rotateX: isInView ? 0 : 45 
      }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.2,
        ease: "easeOut"
      }}
      className="group relative"
    >
      {/* Glassmorphism card with 3D effect */}
      <motion.div
        whileHover={{ 
          scale: 1.05, 
          rotateY: 10,
          rotateX: -10,
          z: 50
        }}
        transition={{ duration: 0.3 }}
        className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden transform-gpu"
      >
        {/* Image background with glassmorphism overlay */}
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            initial={{ scale: 1.2 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Floating icon */}
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotateZ: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 flex items-center justify-center"
          >
            <item.icon className="w-6 h-6 text-white" />
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xl font-bold text-white mb-3"
          >
            {item.title}
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-white/80 text-sm mb-4"
          >
            {item.description}
          </motion.p>

          {/* Features */}
          <div className="space-y-2 mb-4">
            {item.features.map((feature, featureIndex) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + featureIndex * 0.1 }}
                className="flex items-center gap-2 text-white/70 text-xs"
              >
                <div className="w-1.5 h-1.5 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full" />
                {feature}
              </motion.div>
            ))}
          </div>

          {/* CTA button */}
          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-white/90 text-sm font-medium hover:text-white transition-colors"
          >
            Learn more
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* 3D floating elements */}
        <motion.div
          animate={{
            rotateY: [0, 360],
            rotateZ: [0, 10, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full opacity-60"
        />
        
        <motion.div
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
            delay: 2,
          }}
          className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-40"
        />
      </motion.div>
    </motion.div>
  );

  return (
    <section 
      ref={ref}
      className="relative py-20 overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
            delay: 5,
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/20 backdrop-blur-sm" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isInView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Powerful Features for
            <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Modern Finance
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/80 text-lg max-w-3xl mx-auto"
          >
            Experience the future of spend management with AI-powered automation, 
            global vendor networks, and enterprise-grade security.
          </motion.p>
        </motion.div>

        {/* Showcase grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {showcaseItems.map((item, index) => (
            <ShowcaseCard key={item.title} item={item} index={index} />
          ))}
        </div>

        {/* Floating 3D elements */}
        <motion.div
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 20, -20, 0],
            rotateZ: [0, 10, -10, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-10 left-10 w-16 h-16 opacity-30"
        >
          <div className="w-full h-full bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="bg-white/20 rounded-xl p-3"
            >
              <Play className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          animate={{
            rotateY: [0, 360],
            rotateX: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
            delay: 3,
          }}
          className="absolute bottom-10 right-10 w-12 h-12 opacity-30"
        >
          <div className="w-full h-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="bg-white/20 rounded-xl p-2"
            >
              <Zap className="w-4 h-4 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
