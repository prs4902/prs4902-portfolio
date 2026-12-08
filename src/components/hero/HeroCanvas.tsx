"use client";

import React, { useEffect, useRef, useState } from "react";
import type { IconKey } from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcon";

interface SphereSkill {
  name: string;
  icon: IconKey;
}

const SPHERE_SKILLS: SphereSkill[] = [
  { name: "React.js", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Express.js", icon: "express" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "MySQL", icon: "mysql" },
  { name: "Python", icon: "python" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Redux Toolkit", icon: "redux" },
  { name: "Material UI", icon: "mui" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" },
  { name: "Playwright", icon: "playwright" },
  { name: "Selenium", icon: "selenium" },
  { name: "Jest", icon: "jest" },
  { name: "Git", icon: "git" },
  { name: "Figma", icon: "figma" },
  { name: "Docker", icon: "docker" },
];

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const GOLDEN_RATIO = (1 + Math.sqrt(5)) / 2;

const FIBONACCI_POINTS: Point3D[] = SPHERE_SKILLS.map((_, i) => {
  const total = SPHERE_SKILLS.length;
  const theta = (2 * Math.PI * i) / GOLDEN_RATIO;
  const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
  return {
    x: Math.cos(theta) * Math.sin(phi),
    y: Math.sin(theta) * Math.sin(phi),
    z: Math.cos(phi),
  };
});

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredRef = useRef<boolean>(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let angleY = 0.45;
    let angleX = 0.25;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      targetTiltY = nx * 0.55;
      targetTiltX = -ny * 0.42;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.36;
      const fov = 440;

      if (!prefersReducedMotion) {
        const speed = hoveredRef.current ? 0.0005 : isMobile ? 0.0022 : 0.003;
        angleY += speed;
        angleX += (0.25 + targetTiltX - angleX) * 0.04;
      }

      const effectiveY = angleY + targetTiltY;
      const cosY = Math.cos(effectiveY);
      const sinY = Math.sin(effectiveY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Subtle orbital guide ellipses
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(59, 130, 246, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.2, radius * 0.44, -0.32, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(139, 92, 246, 0.13)";
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.08, radius * 0.38, 0.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Project 3D coordinates for each skill icon
      const projected = FIBONACCI_POINTS.map((pt) => {
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.x * sinY + pt.z * cosY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const perspective = fov / (fov + z2 * radius + radius * 1.25);
        return {
          sx: cx + x1 * radius * perspective,
          sy: cy + y2 * radius * perspective,
          z: z2,
          perspective,
        };
      });

      // Draw wireframe connections behind the skill icons
      const maxDist = radius * 0.85;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < maxDist) {
            const depthAlpha = Math.max(0.03, (1 - (a.z + b.z) * 0.25) * 0.2);
            const distFade = 1 - dist / maxDist;
            ctx.strokeStyle = `rgba(96, 165, 250, ${depthAlpha * distFade})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Position skill icon nodes in 3D depth order
      for (let i = 0; i < projected.length; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;

        const p = projected[i];
        const frontFactor = (1 - p.z) * 0.5; // 0 (back) -> 1 (front)
        const opacity = 0.26 + frontFactor * 0.74;
        const scale = 0.68 + frontFactor * 0.42;
        const zIndex = Math.round(frontFactor * 40) + 1;

        el.style.transform = `translate3d(${p.sx.toFixed(1)}px, ${p.sy.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      {/* Wireframe lattice & orbital rings */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* 3D Skill Icon Nodes */}
      {SPHERE_SKILLS.map((skill, idx) => (
        <div
          key={skill.name}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
          onMouseEnter={() => {
            hoveredRef.current = true;
            setHoveredSkill(skill.name);
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
            setHoveredSkill(null);
          }}
          title={skill.name}
          aria-label={skill.name}
          className="group absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-xl border border-white/14 bg-[#0e1017]/90 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.8)] backdrop-blur-sm transition-[border-color,background-color] duration-200 hover:border-[#3b82f6]/75 hover:bg-[#141824] sm:h-10 sm:w-10"
          style={{ willChange: "transform, opacity" }}
        >
          <TechIcon
            name={skill.icon}
            className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
            size={18}
          />
        </div>
      ))}

      {/* Hovered skill readout */}
      {hoveredSkill ? (
        <div className="pointer-events-none absolute left-1/2 top-3 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#3b82f6]/40 bg-[#0e1017]/95 px-3 py-1 font-mono text-[11px] font-medium text-[#f4f6fb] shadow-lg backdrop-blur-md">
          {hoveredSkill}
        </div>
      ) : null}
    </div>
  );
}
