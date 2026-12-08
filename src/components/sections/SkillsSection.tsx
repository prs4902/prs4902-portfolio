"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcon";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            title="Technical Skills"
            subtitle="Technologies, frameworks, databases, and quality-assurance tools I use to design, build, and verify web applications."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#0e1017]/80 p-1.5 lg:shrink-0 lg:flex-nowrap"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`relative cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "text-white"
                  : "text-[#a1aab8] hover:text-white"
              }`}
            >
              {selectedCategory === "all" ? (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#3b82f6]/20 border border-[#3b82f6]/40"
                />
              ) : null}
              <span className="relative z-10">All</span>
            </button>

            {skillCategories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-white" : "text-[#a1aab8] hover:text-white"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#3b82f6]/20 border border-[#3b82f6]/40"
                    />
                  ) : null}
                  <span className="relative z-10">
                    {cat.title.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.05}
              className={
                category.id === "frontend" && selectedCategory === "all"
                  ? "md:col-span-2"
                  : selectedCategory !== "all"
                    ? "md:col-span-2 lg:col-span-3"
                    : undefined
              }
            >
              <SpotlightCard className="flex h-full flex-col p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#f4f6fb]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#a1aab8]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/skill flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#07080c]/85 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3b82f6]/45 hover:bg-[#141824]"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/[0.06] bg-[#0e1017]">
                        <TechIcon
                          name={skill.icon}
                          className="h-3.5 w-3.5"
                          size={14}
                        />
                      </span>
                      <span className="text-sm font-medium text-[#f4f6fb]/95">
                        {skill.name}
                      </span>
                      {skill.note ? (
                        <span className="rounded-full border border-[#22d3ee]/25 bg-[#22d3ee]/10 px-2 py-0.5 font-mono text-[10px] text-[#67e8f9]">
                          {skill.note}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
