"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, profileData } from "@/data/portfolio";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex max-w-[100vw] justify-center px-4 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex w-full min-w-0 max-w-5xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 ${
            scrolled
              ? "border border-white/[0.11] bg-[#0e1017]/82 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* PS Monogram Logo */}
          <a
            href="#home"
            aria-label="Paras Sharma — Home"
            className="group flex items-center gap-2.5 rounded-full px-2 py-1 focus-visible:outline-2 focus-visible:outline-[#3b82f6]"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0e1017] transition-colors duration-200 group-hover:border-[#3b82f6]/60">
              <svg
                viewBox="0 0 36 36"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 26V10H15.5C18.2 10 19.8 11.4 19.8 13.8C19.8 16.2 18.2 17.6 15.5 17.6H12"
                  stroke="#f4f6fb"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M26.5 12.2C25.5 10.8 23.8 10 22 10.2C19.8 10.4 18.5 11.9 18.8 13.6C19.1 15.4 21 16.1 23 16.8C25.2 17.6 27 18.6 27 21.3C27 24.1 24.7 26 21.7 26C19.6 26 17.9 25 16.9 23.4"
                  stroke="#3b82f6"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-[#f4f6fb] sm:inline">
              {profileData.name}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#f4f6fb]"
                        : "text-[#a1aab8] hover:text-[#f4f6fb]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full border border-white/12 bg-white/[0.08]"
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#f4f6fb] transition-colors duration-200 hover:border-[#3b82f6]/60 hover:bg-[#3b82f6]/15 md:inline-flex"
            >
              LinkedIn
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0e1017]/90 text-[#f4f6fb] transition-colors hover:border-[#3b82f6]/60 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-white/12 bg-[#0e1017]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#3b82f6]/15 text-white"
                          : "text-[#a1aab8] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
                      ) : null}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl border border-white/12 bg-white/[0.04] py-2.5 text-center text-xs font-medium text-[#f4f6fb]"
              >
                LinkedIn
              </a>
              <a
                href={profileData.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-xl bg-[#f4f6fb] py-2.5 text-center text-xs font-semibold text-[#07080c]"
              >
                Portfolio
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
