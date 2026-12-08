import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Inter,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const SITE_URL = "https://prs4902.itsfolio.tech";

export const viewport: Viewport = {
  themeColor: "#07080c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Paras Sharma — Full-Stack Web Developer",
    template: "%s | Paras Sharma",
  },
  description:
    "Full-Stack Web Developer building modern digital experiences with React.js, Next.js, TypeScript, Node.js, PostgreSQL, and AI-powered RAG workflows.",
  keywords: [
    "Paras Sharma",
    "Full-Stack Web Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "RAG",
    "Document Intelligence",
    "PostgreSQL",
    "Portfolio",
  ],
  authors: [{ name: "Paras Sharma", url: SITE_URL }],
  creator: "Paras Sharma",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Paras Sharma Portfolio",
    title: "Paras Sharma — Full-Stack Web Developer",
    description:
      "Building modern digital experiences with React.js, Next.js, Node.js, and AI-powered technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Sharma — Full-Stack Web Developer",
    description:
      "Full-Stack Web Developer specializing in React.js, Next.js, TypeScript, Node.js, and AI-powered RAG applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-[#07080c] text-[#f4f6fb] font-sans antialiased selection:bg-[#3b82f6]/30 selection:text-white overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#3b82f6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
