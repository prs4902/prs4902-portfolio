"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { navItems, profileData, socialIconLinks } from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcon";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";

function LinkedInMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const REASON_SUGGESTIONS = [
  "Full-Stack Web Development",
  "React / Next.js Project",
  "AI / RAG Integration",
  "Hiring / Collaboration",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = contactNumber.trim();
    const trimmedReason = reason.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      setError("Please enter a valid contact number.");
      return;
    }

    if (!trimmedReason) {
      setError("Please share your reason for reaching out.");
      return;
    }

    setError(null);

    const message = [
      `Hello Paras,`,
      ``,
      `Name: ${trimmedName}`,
      `Contact Number: ${trimmedPhone}`,
      `Reason of Contact: ${trimmedReason}`,
    ].join("\n");

    const waUrl = `https://wa.me/${profileData.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setLastWhatsappUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section id="contact" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0e1017]/90 p-6 sm:p-10 lg:p-14">
              {/* Ambient atmospheric lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/3 top-0 h-64 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#3b82f6]/20 via-[#8b5cf6]/20 to-[#22d3ee]/20 blur-[110px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_25%,transparent_100%)]"
              />

              <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                {/* Left Column: Direct Details & Links */}
                <div className="min-w-0 lg:col-span-6">
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f4f6fb] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] text-balance">
                    Have an idea? Let&apos;s build something meaningful.
                  </h2>

                  <p className="mt-5 text-base leading-relaxed text-[#a1aab8] sm:text-lg">
                    I&apos;m open to connecting with developers, teams, and
                    organisations working on meaningful web products and modern
                    software experiences.
                  </p>

                  {/* Direct contact metadata */}
                  {profileData.email ? (
                    <div className="mt-8 space-y-3">
                      <a
                        href={`mailto:${profileData.email}`}
                        className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#07080c]/80 px-4 py-3.5 text-sm transition-colors hover:border-[#3b82f6]/45 hover:bg-[#141824]"
                      >
                        <span className="flex items-center gap-3 text-[#f4f6fb]">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#3b82f6]/25 bg-[#3b82f6]/10 text-[#60a5fa]">
                            <Mail className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-xs text-[#6c7587]">
                              Email
                            </span>
                            <span className="font-medium">
                              {profileData.email}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#a1aab8]"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  ) : null}

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      href={profileData.linkedinUrl}
                      variant="primary"
                      external
                    >
                      <LinkedInMark className="h-4 w-4" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>

                    <MagneticButton
                      href={profileData.portfolioUrl}
                      variant="secondary"
                      external
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      <span>Portfolio</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>

                    {profileData.resumeUrl ? (
                      <MagneticButton
                        href={profileData.resumeUrl}
                        variant="ghost"
                        external
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Resume</span>
                      </MagneticButton>
                    ) : null}
                  </div>

                  {/* Icon-only Social & Email Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {socialIconLinks.map((social) => {
                      const isMail = social.href.startsWith("mailto:");
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target={isMail ? undefined : "_blank"}
                          rel={isMail ? undefined : "noopener noreferrer"}
                          aria-label={social.label}
                          title={social.label}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#07080c]/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#141824] focus-visible:outline-2 focus-visible:outline-[#3b82f6]"
                        >
                          <TechIcon
                            name={social.icon}
                            className="h-5 w-5"
                            size={20}
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Right Column: Direct WhatsApp Inquiry Form */}
                <div className="min-w-0 lg:col-span-6">
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="rounded-2xl border border-white/[0.09] bg-[#07080c]/90 p-5 sm:p-7"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-semibold text-[#f4f6fb]">
                            Send a WhatsApp Message
                          </h3>
                          <p className="text-xs text-[#6c7587]">
                            Opens directly in WhatsApp with your details
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#a1aab8]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Aarav Verma"
                          className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0e1017] px-3.5 py-2.5 text-sm text-[#f4f6fb] placeholder:text-[#6c7587] transition-colors focus:border-[#3b82f6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-number"
                          className="block text-xs font-medium text-[#a1aab8]"
                        >
                          Contact Number
                        </label>
                        <input
                          id="contact-number"
                          name="contactNumber"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={contactNumber}
                          onChange={(e) => setContactNumber(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0e1017] px-3.5 py-2.5 text-sm text-[#f4f6fb] placeholder:text-[#6c7587] transition-colors focus:border-[#3b82f6] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-reason"
                          className="block text-xs font-medium text-[#a1aab8]"
                        >
                          Reason of Contact
                        </label>

                        {/* Quick-select topic chips */}
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {REASON_SUGGESTIONS.map((topic) => (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setReason(topic)}
                              className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                                reason === topic
                                  ? "border-[#3b82f6]/60 bg-[#3b82f6]/15 text-white"
                                  : "border-white/[0.08] bg-[#0e1017] text-[#a1aab8] hover:border-white/20 hover:text-white"
                              }`}
                            >
                              {topic}
                            </button>
                          ))}
                        </div>

                        <textarea
                          id="contact-reason"
                          name="reason"
                          required
                          rows={3}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="Tell me briefly about your project, role, or inquiry..."
                          className="mt-2.5 w-full resize-none rounded-xl border border-white/[0.1] bg-[#0e1017] px-3.5 py-2.5 text-sm text-[#f4f6fb] placeholder:text-[#6c7587] transition-colors focus:border-[#3b82f6] focus:outline-none"
                        />
                      </div>

                      {error ? (
                        <p
                          role="alert"
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
                        >
                          {error}
                        </p>
                      ) : null}

                      {lastWhatsappUrl ? (
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                          <span className="flex items-center gap-2">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span>WhatsApp message prepared.</span>
                          </span>
                          <a
                            href={lastWhatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 font-medium underline underline-offset-2 hover:text-white"
                          >
                            Open WhatsApp
                          </a>
                        </div>
                      ) : null}

                      <button
                        type="submit"
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f4f6fb] px-6 py-3 text-sm font-semibold text-[#07080c] shadow-[0_8px_28px_-8px_rgba(34,211,238,0.35)] transition-all duration-200 hover:bg-white active:scale-[0.99]"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#07080c] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0e1017] font-display text-xs font-semibold text-[#f4f6fb]">
              {profileData.initials}
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#f4f6fb]">
                {profileData.name}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[#6c7587]">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>{profileData.location} · Full-Stack Web Developer</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#a1aab8]">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[#f4f6fb]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              {socialIconLinks.map((social) => {
                const isMail = social.href.startsWith("mailto:");
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0e1017] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#141824]"
                  >
                    <TechIcon name={social.icon} className="h-4 w-4" size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
