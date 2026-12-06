import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowUp, Mail, Github, Linkedin, Pause, Play, Sliders, Terminal, Compass } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { navigateToSection } from "@/lib/sectionNav";

export default function Footer() {
  const [bgPaused, setBgPaused] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setBgPaused(Boolean(window.__bgPaused));
    const onMotionSync = (e) => {
      setBgPaused(Boolean(e.detail?.paused));
    };
    window.addEventListener("portfolio:bg-motion", onMotionSync);
    return () => {
      window.removeEventListener("portfolio:bg-motion", onMotionSync);
    };
  }, []);
  const currentYear = new Date().getFullYear();
  const githubSocial = personalInfo.socials.find((s) => s.id === "github");
  const linkedinSocial = personalInfo.socials.find((s) => s.id === "linkedin");

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 1.1, force: true });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }
  };

  const toggleBackgroundMotion = () => {
    const nextPaused = !bgPaused;
    setBgPaused(nextPaused);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio:bg-motion", { detail: { paused: nextPaused } })
      );
    }
  };

  const openShaderStudio = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("portfolio:open-shader-studio"));
    }
  };

  const openCli = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("portfolio:open-cli"));
    }
  };

  return (
    <footer className="pt-12 pb-8 sm:pt-16 border-t border-foreground/[0.07] bg-background/85 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-2">
              Tertarik bekerja sama?
            </h2>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Mari diskusikan ide, kebutuhan proyek, atau peluang kolaborasi pengembangan web dan Android.
            </p>
          </div>
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection(router, "kontak");
            }}
            className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-5 rounded-xl bg-foreground text-background font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all shrink-0"
          >
            Mulai Percakapan
          </Link>
        </div>

        <div className="w-full h-px bg-foreground/[0.07] mb-6 sm:mb-8" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-8 h-8 bg-foreground rounded-xl flex items-center justify-center text-background font-semibold text-xs shrink-0"
            >
              SM
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-xs text-foreground tracking-tight">
                {personalInfo.name}
              </span>
              <span className="text-[11px] tabular-nums text-muted-foreground">
                © {currentYear} All rights reserved.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {githubSocial && (
              <a
                href={githubSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-xl border border-foreground/[0.08] text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {linkedinSocial && (
              <a
                href={linkedinSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-xl border border-foreground/[0.08] text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-xl border border-foreground/[0.08] text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>

            <Link
              href="/eksplorasi"
              className="min-h-[44px] sm:min-h-[38px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-foreground/[0.08] text-xs font-medium text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Eksplorasi</span>
            </Link>

            <button
              type="button"
              onClick={openShaderStudio}
              className="min-h-[44px] sm:min-h-[38px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-foreground/[0.08] text-xs font-medium text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
            >
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tema &amp; 3D</span>
            </button>

            <button
              type="button"
              onClick={openCli}
              className="min-h-[44px] sm:min-h-[38px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-foreground/[0.08] text-xs font-medium text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CLI</span>
            </button>

            <button
              type="button"
              onClick={toggleBackgroundMotion}
              aria-pressed={bgPaused}
              className="min-h-[44px] sm:min-h-[38px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-foreground/[0.08] text-xs font-medium text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
            >
              {bgPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Jalankan 3D</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Jeda 3D</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] sm:min-h-[38px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-foreground/[0.08] text-xs font-medium text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground transition-colors"
            >
              <span>Ke atas</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
