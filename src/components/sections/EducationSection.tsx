"use client";

import React from "react";
import { Award, ExternalLink, GraduationCap, School } from "lucide-react";
import { certificationsData, educationData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Education & Certifications"
          subtitle="Academic foundation in computer applications and mathematics, complemented by focused developer assessments."
        />

        {/* Education Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {educationData.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.08}>
              <SpotlightCard
                spotlightColor="rgba(59, 130, 246, 0.14)"
                className="flex h-full flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141824] text-[#3b82f6]">
                      {edu.type === "university" ? (
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <School className="h-5 w-5 text-[#8b5cf6]" aria-hidden="true" />
                      )}
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {edu.periodOrScores.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full border border-white/12 bg-[#07080c] px-3 py-1 font-mono text-xs tabular-nums text-[#f4f6fb]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#f4f6fb] sm:text-2xl">
                    {edu.degreeOrLevel}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#22d3ee]">
                    {edu.institution}
                  </p>
                </div>

                <p className="mt-5 border-t border-white/[0.07] pt-4 text-sm text-[#a1aab8]">
                  {edu.affiliationOrStream}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Certifications */}
        <Reveal delay={0.14} className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-[#f4f6fb]">
              Certifications &amp; Assessments
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certificationsData.map((cert) => (
              <SpotlightCard
                key={cert.id}
                spotlightColor="rgba(139, 92, 246, 0.14)"
                className="flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Award
                      className="h-5 w-5 text-[#8b5cf6]"
                      aria-hidden="true"
                    />
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}
                        className="text-[#a1aab8] transition-colors hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold leading-snug text-[#f4f6fb]">
                    {cert.title}
                  </h4>
                </div>
                <p className="mt-3 text-xs font-medium text-[#a1aab8]">
                  {cert.issuer}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
