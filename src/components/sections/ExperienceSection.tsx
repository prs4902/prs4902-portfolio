"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BriefcaseBusiness, Lock } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcon";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !containerRef.current || !progressLineRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Professional Experience"
          subtitle="Building production web interfaces, API-driven CRM systems, and reliable testing workflows."
        />

        <div ref={containerRef} className="relative mt-14 pl-7 sm:pl-11">
          {/* Static background timeline track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[11px] top-3 w-px bg-white/[0.08] sm:left-[15px]"
          />
          {/* GSAP animated timeline connector */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute bottom-4 left-[11px] top-3 w-px origin-top bg-gradient-to-b from-[#3b82f6] via-[#8b5cf6] to-[#22d3ee] sm:left-[15px]"
          />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.1}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-7 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-[#3b82f6]/60 bg-[#07080c] shadow-[0_0_16px_rgba(59,130,246,0.45)] sm:-left-11 sm:h-8 sm:w-8"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#3b82f6]" />
                  </span>

                  <SpotlightCard className="p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-3 py-1 text-xs font-medium text-[#93c5fd]">
                            <BriefcaseBusiness
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {exp.type}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#a1aab8]">
                            {exp.period}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#f4f6fb]">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#22d3ee]">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-base leading-relaxed text-[#a1aab8]">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#a1aab8]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b82f6]/80"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack badges with authentic icons */}
                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#141824]/90 px-3 py-1.5 text-xs font-medium text-[#f4f6fb]/90 transition-colors hover:border-white/20"
                        >
                          <TechIcon
                            name={tech.icon}
                            className="h-3.5 w-3.5"
                            size={14}
                          />
                          <span>{tech.name}</span>
                        </span>
                      ))}
                    </div>

                    {exp.confidentialityNote ? (
                      <p className="mt-4 flex items-center gap-2 text-xs text-[#6c7587]">
                        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{exp.confidentialityNote}</span>
                      </p>
                    ) : null}
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
