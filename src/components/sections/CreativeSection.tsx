"use client";

import React from "react";
import { Film, Feather, Music2, Palette } from "lucide-react";
import { creativeInterests, type CreativeInterestItem } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";

function CreativeMotif({ motif }: { motif: CreativeInterestItem["motif"] }) {
  switch (motif) {
    case "music":
      return (
        <div
          aria-hidden="true"
          className="flex h-10 items-end gap-1 rounded-lg border border-white/[0.07] bg-[#07080c]/80 px-3 py-2"
        >
          {[42, 78, 56, 95, 64, 84, 48, 72, 90, 52].map((height, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-gradient-to-t from-[#3b82f6] to-[#22d3ee] transition-all duration-300 group-hover:opacity-100 opacity-75"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      );

    case "poetry":
      return (
        <div
          aria-hidden="true"
          className="space-y-1.5 rounded-lg border border-white/[0.07] bg-[#07080c]/80 px-3 py-2.5"
        >
          <div className="h-1.5 w-3/4 rounded-full bg-[#f4f6fb]/30" />
          <div className="h-1.5 w-1/2 rounded-full bg-[#8b5cf6]/50" />
          <div className="h-1.5 w-2/3 rounded-full bg-[#f4f6fb]/20" />
        </div>
      );

    case "video":
      return (
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#07080c]/80 px-3 py-2.5"
        >
          <span className="h-4 w-7 rounded bg-[#3b82f6]/35 border border-[#3b82f6]/50" />
          <span className="h-4 w-10 rounded bg-[#8b5cf6]/35 border border-[#8b5cf6]/50" />
          <span className="h-4 w-5 rounded bg-[#22d3ee]/30 border border-[#22d3ee]/50" />
        </div>
      );

    case "design":
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#07080c]/80 px-3 py-2"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full bg-[#3b82f6]/80" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#8b5cf6]/80 -ml-2" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#22d3ee]/80 -ml-2" />
          </div>
          <span className="font-mono text-[10px] text-[#6c7587]">
            story · layout
          </span>
        </div>
      );
  }
}

function MotifIcon({ motif }: { motif: CreativeInterestItem["motif"] }) {
  switch (motif) {
    case "music":
      return <Music2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />;
    case "poetry":
      return <Feather className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />;
    case "video":
      return <Film className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />;
    case "design":
      return <Palette className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />;
  }
}

export function CreativeSection() {
  return (
    <section id="creative" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#0e1017] to-[#080a0f] p-7 sm:p-12">
          {/* Subtle editorial ambient wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8b5cf6]/12 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#22d3ee]/10 blur-[110px]"
          />

          <Reveal className="relative z-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f4f6fb] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Beyond Code —{" "}
              <span className="font-serif italic font-normal text-[#e2e8f0]">
                Rhythm, Verse &amp; Visual Storytelling
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#a1aab8] sm:text-lg">
              Engineering is only half of the picture. Music, poetry, and
              short-form video editing shape how I feel pacing, clarity, and
              emotion in the products I build.
            </p>
          </Reveal>

          <div className="relative z-10 mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {creativeInterests.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#07080c]/75 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0e1017]">
                        <MotifIcon motif={item.motif} />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#f4f6fb]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-serif text-base italic text-[#a1aab8]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#a1aab8]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <CreativeMotif motif={item.motif} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
