"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Database,
  FileSearch,
  Lock,
  SearchCheck,
  ShieldCheck,
  Split,
} from "lucide-react";
import {
  additionalProductWork,
  docLensRagStages,
  featuredProjects,
  type ProjectItem,
} from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcon";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

function ProjectArchitecturePreview({
  variant,
}: {
  variant: ProjectItem["visualVariant"];
}) {
  switch (variant) {
    case "thrive":
      return (
        <div className="relative flex min-h-44 min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080c] p-4">
          <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[11px] text-[#a1aab8]">
            <span>next.js router</span>
            <span className="text-[#22d3ee]">serpapi live search</span>
          </div>
          <div className="my-auto grid grid-cols-3 gap-2 sm:grid-cols-5">
            {(
              [
                ["OpenAI", "chatgpt"],
                ["Anthropic", "anthropic"],
                ["Gemini", "gemini"],
                ["Groq", "ai"],
                ["Perplexity", "perplexity"],
              ] as const
            ).map(([label, icon]) => (
              <div
                key={label}
                className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0e1017] px-1 py-2.5 transition-colors group-hover/spot:border-[#3b82f6]/35"
              >
                <TechIcon name={icon} className="h-4 w-4" size={16} />
                <span className="max-w-full truncate text-[10px] text-[#a1aab8]">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[#22d3ee]/20 bg-[#22d3ee]/[0.06] px-3 py-1.5 font-mono text-[11px] text-[#a5f3fc]">
            <SearchCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 truncate">
              Unified AI orchestration + web search context
            </span>
          </div>
        </div>
      );

    case "lifesavers":
      return (
        <div className="relative flex min-h-44 min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080c] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[#22d3ee]">
              thelifesavers.in
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
              Live Platform
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {["Admin Panel", "Lead Tracking", "Invoice Flows"].map((mod) => (
              <div
                key={mod}
                className="min-w-0 rounded-lg border border-white/[0.08] bg-[#0e1017] p-2.5"
              >
                <div className="h-1.5 w-8 rounded-full bg-[#3b82f6]/70" />
                <p className="mt-2 text-xs font-medium text-[#f4f6fb]">
                  {mod}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 font-mono text-[11px] text-[#6c7587]">
            <span>Healthcare Ops</span>
            <span>Role-Based Workflows</span>
          </div>
        </div>
      );

    case "stcrm":
      return (
        <div className="relative flex min-h-44 min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080c] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#a1aab8]">
            <span>react.js client</span>
            <span>rest api sync</span>
          </div>
          <div className="space-y-2">
            {[
              { label: "Lead Pipeline", width: "w-4/5", color: "bg-[#3b82f6]" },
              { label: "API State Layer", width: "w-3/5", color: "bg-[#8b5cf6]" },
              { label: "Activity Feed", width: "w-2/3", color: "bg-[#22d3ee]" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-[#0e1017] px-3 py-2"
              >
                <span className="truncate text-xs text-[#f4f6fb]/90">
                  {row.label}
                </span>
                <div className="h-1.5 w-16 shrink-0 overflow-hidden rounded-full bg-white/10 sm:w-24">
                  <div className={`h-full rounded-full ${row.width} ${row.color}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "evoto":
      return (
        <div className="relative flex min-h-44 min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080c] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#a1aab8]">
            <span>full-stack architecture</span>
            <span>crm</span>
          </div>
          <div className="my-auto flex min-w-0 items-center justify-between gap-1.5 sm:gap-2">
            <div className="min-w-0 flex-1 rounded-lg border border-white/[0.08] bg-[#0e1017] p-2 text-center sm:p-3">
              <TechIcon name="react" className="mx-auto h-5 w-5" size={20} />
              <span className="mt-1.5 block truncate text-[11px] font-medium text-[#f4f6fb]">
                React.js
              </span>
            </div>
            <span className="shrink-0 font-mono text-xs text-[#3b82f6]">→</span>
            <div className="min-w-0 flex-1 rounded-lg border border-white/[0.08] bg-[#0e1017] p-2 text-center sm:p-3">
              <TechIcon name="python" className="mx-auto h-5 w-5" size={20} />
              <span className="mt-1.5 block truncate text-[11px] font-medium text-[#f4f6fb]">
                Python
              </span>
            </div>
            <span className="shrink-0 font-mono text-xs text-[#8b5cf6]">→</span>
            <div className="min-w-0 flex-1 rounded-lg border border-white/[0.08] bg-[#0e1017] p-2 text-center sm:p-3">
              <TechIcon name="postgresql" className="mx-auto h-5 w-5" size={20} />
              <span className="mt-1.5 block truncate text-[11px] font-medium text-[#f4f6fb]">
                PostgreSQL
              </span>
            </div>
          </div>
          <div className="font-mono text-[11px] text-[#6c7587]">
            Frontend features connected to relational backend workflows
          </div>
        </div>
      );
  }
}

export function ProjectsSection() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = docLensRagStages[activeStageIdx];

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Selected Projects & Architecture"
          subtitle="From AI-powered RAG document intelligence and multi-model orchestration to production healthcare and CRM platforms."
        />

        {/* Flagship Case Study: DocLens AI */}
        <Reveal delay={0.08} className="mt-14">
          <SpotlightCard
            spotlightColor="rgba(34, 211, 238, 0.14)"
            className="p-6 sm:p-10"
          >
            <div className="grid min-w-0 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left Narrative */}
              <div className="min-w-0 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-3 py-1 text-xs font-medium text-[#67e8f9]">
                  <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Featured AI Architecture</span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#f4f6fb] sm:text-4xl">
                  DocLens AI
                </h3>
                <p className="mt-1 text-sm font-medium text-[#a1aab8]">
                  Document Intelligence &amp; Retrieval-Augmented Generation
                </p>

                <p className="mt-5 text-base leading-relaxed text-[#a1aab8]">
                  An AI-powered document understanding system focused on
                  extracting and retrieving accurate, context-grounded answers
                  from complex documents with verifiable source references.
                </p>

                <div className="mt-6 space-y-3 text-sm text-[#a1aab8]">
                  <div className="rounded-xl border border-white/[0.07] bg-[#07080c]/75 p-4">
                    <span className="block font-medium text-[#f4f6fb]">
                      Problem &amp; Purpose
                    </span>
                    <p className="mt-1 leading-relaxed">
                      Large, scanned, or unstructured documents make finding exact
                      answers slow. DocLens AI combines OCR, chunking, and hybrid
                      retrieval for trustworthy document Q&amp;A.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#07080c]/75 p-4">
                    <span className="block font-medium text-[#f4f6fb]">
                      Core Technical Concepts
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {[
                        "RAG Workflows",
                        "OCR & Parsing",
                        "Text Chunking",
                        "Vector Embeddings",
                        "Semantic Search",
                        "Keyword Retrieval",
                        "Hybrid Retrieval",
                        "PostgreSQL Vector Storage",
                        "Source References",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.08] bg-[#141824] px-2.5 py-1 font-mono text-[11px] text-[#f4f6fb]/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {[
                    { name: "Next.js", icon: "nextjs" as const },
                    { name: "TypeScript", icon: "typescript" as const },
                    { name: "Python", icon: "python" as const },
                    { name: "PostgreSQL", icon: "postgresql" as const },
                    { name: "RAG", icon: "rag" as const },
                  ].map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#141824]/90 px-3 py-1.5 text-xs font-medium text-[#f4f6fb]"
                    >
                      <TechIcon name={tech.icon} className="h-3.5 w-3.5" size={14} />
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Interactive RAG Pipeline Explorer */}
              <div className="min-w-0 lg:col-span-7">
                <div className="rounded-2xl border border-white/[0.09] bg-[#07080c] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                    <div className="flex items-center gap-2">
                      <Split className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                      <span className="font-mono text-xs font-medium text-[#f4f6fb]">
                        Interactive RAG Architecture Pipeline
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#6c7587]">
                      Select any stage to inspect
                    </span>
                  </div>

                  {/* Interactive Stage Tabs */}
                  <div
                    role="tablist"
                    aria-label="DocLens AI pipeline stages"
                    className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5"
                  >
                    {docLensRagStages.map((stage, idx) => {
                      const isSelected = idx === activeStageIdx;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setActiveStageIdx(idx)}
                          className={`group relative cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                            isSelected
                              ? "border-[#22d3ee]/55 bg-[#22d3ee]/10 text-white"
                              : "border-white/[0.07] bg-[#0e1017] text-[#a1aab8] hover:border-white/20 hover:text-white"
                          }`}
                        >
                          <span className="block font-mono text-[10px] text-[#22d3ee]">
                            {stage.step}
                          </span>
                          <span className="mt-0.5 block text-xs font-medium leading-snug">
                            {stage.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Stage Inspector */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-5 rounded-xl border border-white/[0.08] bg-[#0e1017]/90 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-lg font-semibold text-[#f4f6fb]">
                          {activeStage.step}. {activeStage.title}
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {activeStage.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#93c5fd]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#a1aab8]">
                        {activeStage.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                        {activeStage.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-center gap-2.5 text-xs text-[#f4f6fb]/90"
                          >
                            <Database
                              className="h-3.5 w-3.5 shrink-0 text-[#22d3ee]"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>

                  {/* Pipeline Flow Summary */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0e1017]/50 px-4 py-3 text-xs text-[#a1aab8]">
                    <span className="flex items-center gap-2">
                      <ShieldCheck
                        className="h-4 w-4 text-[#22d3ee]"
                        aria-hidden="true"
                      />
                      <span>
                        Hybrid Retrieval = Vector Similarity + Keyword Matching
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-[#6c7587]">
                      PostgreSQL Storage
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Remaining Featured Projects Grid */}
        <div className="mt-8 grid min-w-0 gap-6 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.06}
              className="min-w-0"
            >
              <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
                <ProjectArchitecturePreview variant={project.visualVariant} />

                <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] text-[#22d3ee]">
                      {project.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#f4f6fb]">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#a1aab8]">{project.subtitle}</p>
                  </div>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[#f4f6fb] transition-colors hover:border-[#3b82f6]/60 hover:bg-[#3b82f6]/15"
                    >
                      <span>Live Website</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : project.isConfidential ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#07080c] px-3 py-1 text-[11px] text-[#6c7587]">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>Private / NDA</span>
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#a1aab8]">
                  {project.description}
                </p>

                <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#07080c]/60 p-3.5 text-xs leading-relaxed text-[#a1aab8]">
                  <span className="font-medium text-[#f4f6fb]">Purpose: </span>
                  {project.purpose}
                </div>

                <ul className="mt-4 space-y-1.5">
                  {project.contribution.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#a1aab8]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b5cf6]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#141824] px-2.5 py-1 text-xs font-medium text-[#f4f6fb]/90"
                    >
                      <TechIcon name={tech.icon} className="h-3.5 w-3.5" size={14} />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Additional Permitted Product Work */}
        <Reveal delay={0.12} className="mt-8">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0e1017]/60 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#f4f6fb]">
                Additional Product Contributions
              </h3>
              <span className="font-mono text-xs text-[#6c7587]">
                Client &amp; Mobile Product Work
              </span>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {additionalProductWork.map((work) => (
                <div
                  key={work.id}
                  className="rounded-xl border border-white/[0.07] bg-[#07080c]/80 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[#f4f6fb]">
                      {work.title}
                    </h4>
                    <span className="rounded-full border border-white/10 bg-[#141824] px-2.5 py-0.5 font-mono text-[11px] text-[#22d3ee]">
                      {work.context}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1aab8]">
                    {work.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {work.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md border border-white/[0.07] bg-[#0e1017] px-2.5 py-1 text-xs text-[#f4f6fb]/85"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  {work.confidentialNote ? (
                    <p className="mt-3.5 flex items-center gap-1.5 text-xs text-[#6c7587]">
                      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{work.confidentialNote}</span>
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
