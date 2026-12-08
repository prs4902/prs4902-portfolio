"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Compass, Layers3 } from "lucide-react";
import { aboutData, profileData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Portrait / Identity Architectural Frame */}
          <Reveal className="lg:col-span-5">
            <SpotlightCard
              spotlightColor="rgba(139, 92, 246, 0.16)"
              className="p-6 sm:p-8"
            >
              {profileData.portraitUrl ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-[#07080c]">
                  <Image
                    src={profileData.portraitUrl}
                    alt={`${profileData.name} — ${profileData.role}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                </div>
              ) : (
                <div className="relative flex min-h-[360px] w-full flex-col justify-between gap-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080c] p-5 sm:min-h-[400px] sm:p-6">
                  {/* Subtle ambient glow + dot grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-55"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#3b82f6]/18 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-14 -left-14 h-48 w-48 rounded-full bg-[#8b5cf6]/16 blur-3xl"
                  />

                  {/* Top metadata row */}
                  <div className="relative z-10 flex items-center justify-between font-mono text-xs text-[#a1aab8]">
                    <span>{profileData.location}</span>
                    <span>React · Next.js · Node.js</span>
                  </div>

                  {/* Center PS Architectural Monogram */}
                  <div className="relative z-10 my-auto flex flex-col items-center py-6">
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/12 bg-[#0e1017]/90 shadow-[0_20px_50px_-15px_rgba(59,130,246,0.35)]">
                      <svg
                        viewBox="0 0 64 64"
                        className="h-14 w-14"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M16 46V18H27.5C32.2 18 35 20.5 35 24.8C35 29.1 32.2 31.6 27.5 31.6H21.5"
                          stroke="#f4f6fb"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M47 21.8C45.2 19.3 42.3 18 39.2 18.3C35.3 18.7 33 21.3 33.5 24.4C34.1 27.6 37.3 28.8 40.9 30.1C44.7 31.4 48 33.2 48 38C48 42.9 43.9 46.2 38.6 46.2C34.9 46.2 31.9 44.5 30.2 41.7"
                          stroke="#3b82f6"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <p className="mt-5 font-display text-lg font-semibold tracking-tight text-[#f4f6fb]">
                      {profileData.name}
                    </p>
                    <p className="mt-1 text-sm text-[#a1aab8]">
                      {profileData.role}
                    </p>
                  </div>

                  {/* Bottom focus bar */}
                  <div className="relative z-10 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-4 text-xs">
                    <div className="rounded-lg border border-white/[0.06] bg-[#0e1017]/80 px-3 py-2">
                      <span className="block text-[#6c7587]">Experience</span>
                      <span className="mt-0.5 block font-medium text-[#f4f6fb]">
                        ~2 Years Building Web Apps
                      </span>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-[#0e1017]/80 px-3 py-2">
                      <span className="block text-[#6c7587]">Primary Focus</span>
                      <span className="mt-0.5 block font-medium text-[#f4f6fb]">
                        Full-Stack &amp; AI / RAG
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* What I Bring */}
              <div className="mt-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#f4f6fb]">
                  <Layers3 className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" />
                  <span>What I Bring to a Team</span>
                </div>
                <ul className="space-y-2">
                  {aboutData.pillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#a1aab8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]/80"
                        aria-hidden="true"
                      />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-7">
            <SectionHeading title="Turning ideas and designs into clean, practical digital experiences." />

            <Reveal delay={0.08}>
              <p className="mt-8 text-lg leading-relaxed text-[#f4f6fb]/95 sm:text-xl sm:leading-relaxed">
                {aboutData.lead}
              </p>
            </Reveal>

            <div className="mt-6 space-y-5">
              {aboutData.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.12 + index * 0.05}>
                  <p className="text-base leading-relaxed text-[#a1aab8]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Professional Interests */}
            <Reveal delay={0.28}>
              <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#0e1017]/70 p-6">
                <div className="flex items-center gap-2 text-sm font-medium text-[#f4f6fb]">
                  <Compass className="h-4 w-4 text-[#8b5cf6]" aria-hidden="true" />
                  <span>Opportunities &amp; Technical Focus</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {aboutData.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-white/[0.08] bg-[#141824]/80 px-3.5 py-1.5 text-xs font-medium text-[#a1aab8] transition-colors duration-200 hover:border-[#3b82f6]/40 hover:text-[#f4f6fb]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
