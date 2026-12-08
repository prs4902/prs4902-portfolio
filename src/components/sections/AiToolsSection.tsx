"use client";

import React from "react";
import { Cpu, DatabaseZap, ShieldCheck } from "lucide-react";
import { aiToolsData } from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcon";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

export function AiToolsSection() {
  return (
    <section id="ai-workflow" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Philosophy & AI Systems Summary */}
          <div className="lg:col-span-5">
            <SectionHeading
              title="AI-Assisted Development & Modern Workflows"
              subtitle="Integrating AI assistants into daily engineering while maintaining strict ownership over architecture, code review, and maintainability."
            />

            <Reveal delay={0.1} className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0e1017]/80 p-5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#f4f6fb]">
                  <ShieldCheck
                    className="h-4 w-4 text-[#22d3ee]"
                    aria-hidden="true"
                  />
                  <span>Human Judgement First</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#a1aab8]">
                  I use AI tools for research, understanding unfamiliar concepts,
                  debugging, brainstorming, and accelerating implementation—while
                  validating outputs and keeping code quality and maintainability
                  first.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0e1017]/80 p-5">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#f4f6fb]">
                  <DatabaseZap
                    className="h-4 w-4 text-[#8b5cf6]"
                    aria-hidden="true"
                  />
                  <span>RAG, Embeddings &amp; AI Pipelines</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#a1aab8]">
                  Beyond workflow tooling, I actively build AI-powered product
                  features involving Retrieval-Augmented Generation, OCR document
                  parsing, vector embeddings, hybrid search, and multi-provider
                  LLM integrations.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive 11-Tool Grid */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <SpotlightCard
                spotlightColor="rgba(139, 92, 246, 0.14)"
                className="p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#f4f6fb]">
                    <Cpu className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" />
                    <span>Tools Explored &amp; Used in Workflow</span>
                  </div>
                  <span className="font-mono text-xs text-[#6c7587]">
                    {aiToolsData.length} Tools
                  </span>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {aiToolsData.map((tool) => (
                    <div
                      key={tool.name}
                      className="group/tool flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-[#07080c]/85 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8b5cf6]/45 hover:bg-[#141824]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0e1017] transition-transform duration-200 group-hover/tool:scale-105">
                        <TechIcon
                          name={tool.icon}
                          className="h-4 w-4"
                          size={18}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-[#f4f6fb]">
                          {tool.name}
                        </p>
                        <p className="truncate text-xs text-[#a1aab8]">
                          {tool.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
