import React from "react";
import {
  siReact,
  siNextdotjs,
  siJavascript,
  siTypescript,
  siHtml5,
  siCss,
  siTailwindcss,
  siMui,
  siBootstrap,
  siRedux,
  siNodedotjs,
  siExpress,
  siPython,
  siFastapi,
  siMongodb,
  siMysql,
  siPostgresql,
  siSelenium,
  siJest,
  siTestinglibrary,
  siGit,
  siGithub,
  siFigma,
  siDocker,
  siClaude,
  siClaudecode,
  siCursor,
  siGithubcopilot,
  siGooglegemini,
  siGoogle,
  siAnthropic,
  siPerplexity,
  siInstagram,
  siSnapchat,
  siYoutube,
} from "simple-icons";
import {
  Bot,
  Bug,
  ClipboardCheck,
  Code2,
  Cpu,
  DatabaseZap,
  Globe,
  Layers,
  Network,
  Orbit,
  Search,
  Smartphone,
  Sparkles,
  TestTube2,
  Wand2,
  Workflow,
} from "lucide-react";
import type { IconKey } from "@/data/portfolio";

interface SimpleIconShape {
  path: string;
  hex: string;
  title: string;
}

const SIMPLE_ICON_MAP: Partial<
  Record<IconKey, { icon: SimpleIconShape; brightHex?: string }>
> = {
  react: { icon: siReact },
  nextjs: { icon: siNextdotjs, brightHex: "#f4f6fb" },
  javascript: { icon: siJavascript },
  typescript: { icon: siTypescript },
  html5: { icon: siHtml5 },
  css3: { icon: siCss, brightHex: "#a855f7" },
  tailwindcss: { icon: siTailwindcss },
  mui: { icon: siMui },
  bootstrap: { icon: siBootstrap, brightHex: "#a78bfa" },
  redux: { icon: siRedux, brightHex: "#a855f7" },
  nodejs: { icon: siNodedotjs },
  express: { icon: siExpress, brightHex: "#e2e8f0" },
  python: { icon: siPython, brightHex: "#60a5fa" },
  fastapi: { icon: siFastapi },
  mongodb: { icon: siMongodb },
  mysql: { icon: siMysql, brightHex: "#60a5fa" },
  postgresql: { icon: siPostgresql, brightHex: "#60a5fa" },
  selenium: { icon: siSelenium },
  jest: { icon: siJest, brightHex: "#f43f5e" },
  testinglibrary: { icon: siTestinglibrary, brightHex: "#fb7185" },
  git: { icon: siGit },
  github: { icon: siGithub, brightHex: "#f4f6fb" },
  figma: { icon: siFigma },
  docker: { icon: siDocker, brightHex: "#60a5fa" },
  claudecode: { icon: siClaudecode, brightHex: "#fb923c" },
  anthropic: { icon: siAnthropic, brightHex: "#f4f6fb" },
  copilot: { icon: siGithubcopilot, brightHex: "#f4f6fb" },
  cursor: { icon: siCursor, brightHex: "#f4f6fb" },
  gemini: { icon: siGooglegemini, brightHex: "#60a5fa" },
  perplexity: { icon: siPerplexity },
  stitch: { icon: siGoogle, brightHex: "#60a5fa" },
  googleflow: { icon: siGoogle, brightHex: "#22d3ee" },
  instagram: { icon: siInstagram, brightHex: "#ff2e80" },
  snapchat: { icon: siSnapchat, brightHex: "#fffc00" },
  youtube: { icon: siYoutube, brightHex: "#ff3333" },
};

// Keep siClaude imported for completeness if needed
void siClaude;

interface TechIconProps {
  name: IconKey;
  className?: string;
  size?: number;
  colored?: boolean;
}

export function TechIcon({
  name,
  className = "h-4 w-4 shrink-0",
  size = 16,
  colored = true,
}: TechIconProps) {
  const brandEntry = SIMPLE_ICON_MAP[name];

  if (brandEntry) {
    const fillColor = colored
      ? brandEntry.brightHex ?? `#${brandEntry.icon.hex}`
      : "currentColor";

    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={fillColor}
        aria-hidden="true"
        className={className}
      >
        <path d={brandEntry.icon.path} />
      </svg>
    );
  }

  // Fallback Lucide / geometric icons for tools without a Simple Icons entry
  switch (name) {
    case "playwright":
      return <TestTube2 className={className} style={{ color: colored ? "#45ba4b" : undefined }} aria-hidden="true" />;
    case "restapi":
      return <Network className={className} style={{ color: colored ? "#38bdf8" : undefined }} aria-hidden="true" />;
    case "manualtesting":
      return <ClipboardCheck className={className} style={{ color: colored ? "#a78bfa" : undefined }} aria-hidden="true" />;
    case "debugging":
      return <Bug className={className} style={{ color: colored ? "#f59e0b" : undefined }} aria-hidden="true" />;
    case "ai":
      return <Sparkles className={className} style={{ color: colored ? "#8b5cf6" : undefined }} aria-hidden="true" />;
    case "rag":
      return <DatabaseZap className={className} style={{ color: colored ? "#22d3ee" : undefined }} aria-hidden="true" />;
    case "chatgpt":
    case "codex":
      return <Bot className={className} style={{ color: colored ? "#10b981" : undefined }} aria-hidden="true" />;
    case "grok":
      return <Cpu className={className} style={{ color: colored ? "#e2e8f0" : undefined }} aria-hidden="true" />;
    case "napkin":
      return <Workflow className={className} style={{ color: colored ? "#fbbf24" : undefined }} aria-hidden="true" />;
    case "antigravity":
      return <Orbit className={className} style={{ color: colored ? "#3b82f6" : undefined }} aria-hidden="true" />;
    case "serpapi":
      return <Search className={className} style={{ color: colored ? "#22d3ee" : undefined }} aria-hidden="true" />;
    case "android":
    case "ios":
      return <Smartphone className={className} style={{ color: colored ? "#38bdf8" : undefined }} aria-hidden="true" />;
    default:
      return name === "stitch" ? (
        <Wand2 className={className} aria-hidden="true" />
      ) : (
        <Code2 className={className} aria-hidden="true" />
      );
  }
}

export { Globe, Layers };
