import React, { useState } from "react";
import Link from "next/link";
import { ArrowUp, Mail, Github, Linkedin, Pause, Play } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export default function Footer() {
  const [bgPaused, setBgPaused] = useState(false);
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

  return (
    <footer className="pt-12 pb-8 sm:pt-16 border-t border-border bg-background/90 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-2">
              Tertarik bekerja sama?
            </h2>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Mari diskusikan ide, kebutuhan proyek, atau peluang kolaborasi pengembangan web dan Android.
            </p>
          </div>
          <Link
            href="#kontak"
            className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-5 rounded-md bg-foreground text-background font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition-all shrink-0"
          >
            Mulai Percakapan
          </Link>
        </div>

        <div className="w-full h-px bg-border mb-6 sm:mb-8" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-8 h-8 bg-foreground rounded-md flex items-center justify-center text-background font-mono font-bold text-xs shrink-0"
            >
              SM
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xs text-foreground tracking-tight">
                {personalInfo.name}
              </span>
              <span className="text-[11px] text-muted-foreground font-mono">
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
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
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
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={toggleBackgroundMotion}
              aria-pressed={bgPaused}
              className="min-h-[44px] sm:min-h-[38px] px-3 inline-flex items-center gap-1.5 rounded-md border border-border text-xs font-mono text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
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
              className="min-h-[44px] sm:min-h-[38px] px-3 inline-flex items-center gap-1.5 rounded-md border border-border text-xs font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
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
