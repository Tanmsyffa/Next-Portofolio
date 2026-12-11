import React, { useState, useEffect } from "react";
import { Github, Star, GitFork, GitCommitHorizontal, Scale, RefreshCw } from "lucide-react";

function extractRepoSlug(githubUrl) {
  if (typeof githubUrl !== "string") return null;
  const match = githubUrl.match(/^https:\/\/github\.com\/([^/]+\/[^/]+?)(?:\/)?$/i);
  return match ? match[1] : null;
}

function formatRelativePush(isoDate) {
  if (!isoDate) return "";
  try {
    const diffMs = new Date(isoDate).getTime() - Date.now();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    const rtf = new Intl.RelativeTimeFormat("id-ID", { numeric: "auto" });
    if (Math.abs(diffDays) < 1) {
      return rtf.format(Math.round(diffMs / (1000 * 60 * 60)), "hour");
    }
    if (Math.abs(diffDays) < 30) {
      return rtf.format(diffDays, "day");
    }
    return rtf.format(Math.round(diffDays / 30), "month");
  } catch {
    return "";
  }
}

export default function GitHubRepoMeta({ githubUrl }) {
  const [meta, setMeta] = useState(null);
  const [status, setStatus] = useState("idle");
  const [retryCount, setRetryCount] = useState(0);

  const slug = extractRepoSlug(githubUrl);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setStatus("loading");

    fetch(`/api/github-repo?repo=${encodeURIComponent(slug)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Unavailable");
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        setMeta(json);
        setStatus("ready");
      })
      .catch(() => {
        if (!active) return;
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [slug, retryCount]);

  if (!slug) return null;

  if (status === "error") {
    return (
      <div
        role="status"
        className="mb-6 rounded-xl border border-foreground/[0.08] bg-foreground/[0.02] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground"
      >
        <span>Info langsung GitHub API sedang tidak dapat dimuat.</span>
        <button
          type="button"
          onClick={() => setRetryCount((count) => count + 1)}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-lg border border-foreground/[0.1] text-foreground hover:bg-foreground/[0.06] transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Coba Lagi</span>
        </button>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-foreground hover:opacity-75 transition-opacity"
        >
          <Github className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Buka {slug}</span>
        </a>
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mb-6 rounded-xl border border-foreground/[0.07] bg-foreground/[0.02] px-4 py-3 text-xs text-muted-foreground"
      >
        Memuat info repositori GitHub...
      </div>
    );
  }

  if (!meta) return null;

  return (
    <div className="mb-6 rounded-xl border border-foreground/[0.08] bg-foreground/[0.03] px-4 py-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs text-muted-foreground">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <a
          href={meta.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-foreground hover:opacity-75 transition-opacity"
        >
          <Github className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{meta.fullName}</span>
        </a>
        {meta.language && (
          <span className="font-medium text-foreground/85">{meta.language}</span>
        )}
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Star className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{meta.stars}</span>
        </span>
        {meta.forks > 0 && (
          <span className="inline-flex items-center gap-1 tabular-nums">
            <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{meta.forks}</span>
          </span>
        )}
        {meta.license && (
          <span className="inline-flex items-center gap-1">
            <Scale className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{meta.license}</span>
          </span>
        )}
      </div>

      {meta.pushedAt && (
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <GitCommitHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Update {formatRelativePush(meta.pushedAt)}</span>
        </span>
      )}
    </div>
  );
}
