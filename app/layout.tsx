import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { HalftoneCloudsBg } from "@/components/halftone-clouds-bg";
import { MobileNav } from "@/components/mobile-nav";
import { Sidebar } from "@/components/sidebar";
import { CleanAnchors } from "@/components/clean-anchors";
import { PerfTierSync } from "@/components/perf-tier";
import { ThemeProvider } from "@/components/theme-provider";
import { TypingTest } from "@/components/typing-test";
import { site } from "@/data/site";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0f" },
  ],
};

// Resolve light / dark / system and baseline CPU/RAM tier before first paint so there is no flash.
const themeScript = `(function(){try{var c=localStorage.getItem("theme")||"system";}catch(e){var c="system"}var d=c==="dark"||(c==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.dataset.theme=d?"dark":"light";r.dataset.themeChoice=c;try{if(localStorage.getItem("sidebar")==="collapsed")r.dataset.sidebar="collapsed"}catch(e){}try{var n=navigator,hc=n.hardwareConcurrency||8,dm=n.deviceMemory||8,sd=n.connection&&n.connection.saveData;r.dataset.perf=(sd||hc<=2||dm<=2)?"low":(hc<=4||dm<=4)?"medium":"high"}catch(e){r.dataset.perf="high"}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Without JS nothing can reveal the entrance animation — show everything */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="fixed left-4 top-[-3rem] z-[100] rounded-md bg-ink px-3 py-2 font-mono text-xs font-medium text-bg focus:top-4"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <HalftoneCloudsBg />
          <MobileNav />
          <TypingTest />
          <PerfTierSync />
          <CleanAnchors />
          <div className="relative z-10 mx-auto max-w-[64rem] lg:grid lg:grid-cols-[13.5rem_minmax(0,45rem)] lg:justify-between lg:gap-10 lg:px-6">
            <Sidebar />
            <main id="main" className="min-w-0 overflow-x-clip">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
