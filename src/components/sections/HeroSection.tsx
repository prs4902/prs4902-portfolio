"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { heroTicker, profileData } from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcon";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TextMaskReveal } from "@/components/motion/Reveal";
import { HeroCanvas } from "@/components/hero/HeroCanvas";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--hero-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--hero-my", `${e.clientY - rect.top}px`);
  };

  const tickerItems = [...heroTicker, ...heroTicker];

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden pt-28 pb-8 sm:pt-32 sm:pb-10"
    >
      {/* Atmospheric background layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_38%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-[#3b82f6]/12 blur-[130px] animate-orb-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-1/6 h-[26rem] w-[26rem] rounded-full bg-[#8b5cf6]/10 blur-[140px] animate-orb-slow"
      />

      {/* Interactive mouse-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(680px circle at var(--hero-mx, 55%) var(--hero-my, 42%), rgba(59, 130, 246, 0.11), rgba(139, 92, 246, 0.04) 38%, transparent 65%)",
        }}
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e1017]/80 px-3.5 py-1.5 text-xs text-[#a1aab8] backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
            <span>{profileData.location}</span>
            <span className="text-white/20">•</span>
            <span className="text-[#f4f6fb]/90">
              React · Next.js · Node.js · AI / RAG
            </span>
          </motion.div>

          <h1 className="font-display text-4xl font-semibold tracking-[-0.035em] text-[#f4f6fb] sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            <TextMaskReveal delay={0.05}>
              Hello, I&apos;m {profileData.name}.
            </TextMaskReveal>
            <TextMaskReveal
              delay={0.18}
              className="mt-2 text-[#a1aab8] font-medium"
            >
              {profileData.role}
            </TextMaskReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#a1aab8] sm:text-lg"
          >
            {profileData.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.44,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#projects" variant="primary">
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton href="#contact" variant="secondary">
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            {profileData.resumeUrl ? (
              <MagneticButton
                href={profileData.resumeUrl}
                variant="ghost"
                external
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            ) : null}
          </motion.div>
        </div>

        {/* Interactive 3D Architectural Lattice Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex h-[280px] w-full max-w-[360px] items-center justify-center sm:h-[360px] sm:max-w-[440px] lg:col-span-5 lg:h-[440px] lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute inset-8 rounded-full border border-white/[0.06] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.14),rgba(139,92,246,0.05)_50%,transparent_72%)]"
          />
          <HeroCanvas />
          {/* Subtle floating engineering anchor badge */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0e1017]/85 px-3.5 py-1 font-mono text-[11px] text-[#a1aab8] backdrop-blur-md">
            full-stack · rag · ui systems
          </div>
        </motion.div>
      </div>

      {/* Technology Stack Animated Ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-6"
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e1017]/65 py-3.5 backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-6 pr-6">
            {tickerItems.map((tech, index) => (
              <div
                key={`${tech.name}-${index}`}
                className="flex items-center gap-2.5 whitespace-nowrap text-sm text-[#a1aab8]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-[#141824]">
                  <TechIcon name={tech.icon} className="h-3.5 w-3.5" size={14} />
                </span>
                <span className="font-medium text-[#f4f6fb]/90">{tech.name}</span>
                <span className="ml-3 text-white/15" aria-hidden="true">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
