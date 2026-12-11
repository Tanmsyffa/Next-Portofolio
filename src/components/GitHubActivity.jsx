import React, { useState, useEffect, useCallback } from "react";
import { Github, ArrowUpRight, RefreshCw, Star, GitCommitHorizontal } from "lucide-react";
import { m } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";
import { usePortfolioStyle } from "@/lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "@/components/StyleMotionText";

const barShadeClasses = [
  "bg-foreground",
  "bg-foreground/70",
  "bg-foreground/45",
  "bg-foreground/28",
  "bg-foreground/15",
];

function formatRelativeDate(isoDate) {
  if (!isoDate) return "";
  try {
    const diffMs = new Date(isoDate).getTime() - Date.now();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    const rtf = new Intl.RelativeTimeFormat("id-ID", { numeric: "auto" });
    if (Math.abs(diffDays) < 1) {
      const diffHours = Math.round(diffMs / (1000 * 60 * 60));
      return rtf.format(diffHours, "hour");
    }
    if (Math.abs(diffDays) < 30) {
      return rtf.format(diffDays, "day");
    }
    const diffMonths = Math.round(diffDays / 30);
    return rtf.format(diffMonths, "month");
  } catch {
    return "";
  }
}

export default function GitHubActivity() {
  const activeStyle = usePortfolioStyle();
  const [status, setStatus] = useState("loading");
  const [data, setData] = useState(null);

  const githubSocial = personalInfo.socials.find((s) => s.id === "github");
  const fallbackUrl = githubSocial?.url || "https://github.com/Tanmsyffa";

  const loadActivity = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/github");
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setData(json);
      setStatus(json.recentRepos?.length > 0 ? "ready" : "empty");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const section = document.getElementById("github");
    if (!section || !("IntersectionObserver" in window)) {
      loadActivity();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        loadActivity();
      },
      { rootMargin: "240px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [loadActivity]);

  return (
    <section
      id="github"
      className="py-12 sm:py-16 lg:py-20 border-t border-foreground/[0.07]"
    >
      <m.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <m.div
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
              Aktivitas Kode Langsung
            </p>
            {activeStyle === "cinematic" ? (
              <CinematicRevealText
                key="cinematic-github-h2"
                as="h2"
                text="Repositori terbaru di GitHub"
                className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground"
              />
            ) : activeStyle === "kinetic" ? (
              <KineticMaskHeading
                key="kinetic-github-h2"
                as="h2"
                text="Repositori terbaru di GitHub"
                className="text-2xl sm:text-4xl tracking-tight text-foreground"
              />
            ) : (
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                Repositori terbaru di GitHub
              </h2>
            )}
          </div>

          <a
            href={data?.profileUrl || fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] sm:min-h-[38px] self-start sm:self-auto inline-flex items-center gap-2 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-foreground hover:bg-foreground/[0.06] hover:border-foreground/20 transition-all"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{githubSocial?.username || "@Tanmsyffa"}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
          </a>
        </m.div>

        {status === "loading" && (
          <div
            role="status"
            aria-live="polite"
            className="spatial-panel rounded-2xl p-6 sm:p-8 min-h-[200px] flex items-center justify-center text-center"
          >
            <p className="text-sm text-muted-foreground">
              Memuat aktivitas GitHub langsung dari @Tanmsyffa...
            </p>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="spatial-panel rounded-2xl p-6 sm:p-8 min-h-[180px] flex flex-col items-center justify-center text-center gap-4"
          >
            <div>
              <p className="text-sm font-medium text-foreground mb-1">
                Data langsung dari GitHub API sedang tidak dapat dimuat.
              </p>
              <p className="text-xs text-muted-foreground">
                Coba muat ulang atau lihat repositori terbaru langsung di profil GitHub.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={loadActivity}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Coba Lagi</span>
              </button>
              <a
                href={fallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
              >
                <span>Buka GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {status === "empty" && (
          <div className="spatial-panel rounded-2xl p-6 sm:p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Belum ada repositori publik yang tercatat di profil GitHub saat ini.
            </p>
          </div>
        )}

        {status === "ready" && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
            <div
              onMouseMove={handleSpatialPointerMove}
              className="spatial-panel lg:col-span-4 rounded-2xl p-5 sm:p-6"
            >
              <div className="relative z-10">
                <div className="grid grid-cols-2 gap-4 pb-5 mb-5 border-b border-foreground/[0.07]">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Repo Publik</p>
                    <p className="text-2xl font-semibold tabular-nums text-foreground">
                      {data.publicRepos}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Total Stars</p>
                    <p className="text-2xl font-semibold tabular-nums text-foreground">
                      {data.totalStars}
                    </p>
                  </div>
                </div>

                {data.topLanguages?.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-foreground mb-3">
                      Bahasa Dominan (GitHub)
                    </p>

                    <div
                      className="h-2 w-full rounded-full overflow-hidden flex gap-0.5 bg-foreground/[0.06] mb-3.5"
                      aria-hidden="true"
                    >
                      {data.topLanguages.map((lang, idx) => (
                        <div
                          key={lang.name}
                          className={barShadeClasses[idx % barShadeClasses.length]}
                          style={{ width: `${Math.max(lang.percent, 4)}%` }}
                        />
                      ))}
                    </div>

                    <ul className="space-y-2">
                      {data.topLanguages.map((lang, idx) => (
                        <li
                          key={lang.name}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="inline-flex items-center gap-2 text-foreground font-medium">
                            <span
                              aria-hidden="true"
                              className={`w-2 h-2 rounded-full ${
                                barShadeClasses[idx % barShadeClasses.length]
                              }`}
                            />
                            <span>{lang.name}</span>
                          </span>
                          <span className="tabular-nums text-muted-foreground">
                            {lang.percent}% ({lang.count})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {data.recentRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleSpatialPointerMove}
                  className="spatial-panel rounded-2xl p-5 flex flex-col justify-between gap-4 group"
                >
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-sm font-semibold text-foreground tracking-tight break-all">
                        {repo.name}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {repo.description || "Repositori pengembangan publik di GitHub."}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-foreground/[0.07] text-[11px] text-muted-foreground">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="font-medium text-foreground/85">{repo.language}</span>
                      )}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Star className="w-3 h-3" aria-hidden="true" />
                          <span>{repo.stars}</span>
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <GitCommitHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{formatRelativeDate(repo.pushedAt)}</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </m.div>
    </section>
  );
}
