import React, { useState } from "react";
import { Monitor, Smartphone, Play, ExternalLink, X, ShieldAlert } from "lucide-react";

export default function LiveProjectPreview({ url, title, allowEmbed = true }) {
  const [status, setStatus] = useState(allowEmbed ? "idle" : "blocked");
  const [loaded, setLoaded] = useState(false);
  const [viewport, setViewport] = useState("desktop");

  if (!url) return null;

  const cleanHost = url.replace(/^https?:\/\//, "");

  const handleLoadPreview = async () => {
    setStatus("checking");
    setLoaded(false);
    try {
      const res = await fetch(`/api/check-embed?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error("Check failed");
      const data = await res.json();
      if (data.embeddable) {
        setStatus("mounted");
      } else if (data.reason === "blocked_by_headers") {
        setStatus("blocked");
      } else {
        setStatus("unreachable");
      }
    } catch {
      setStatus("unreachable");
    }
  };

  return (
    <div className="mb-7 pt-6 border-t border-foreground/[0.07]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-sm font-semibold text-foreground tracking-tight">
            Preview Interaktif Langsung
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {status === "blocked"
              ? "Situs tujuan membatasi tampilan iframe demi keamanan browser."
              : "Coba tampilan langsung aplikasi dalam mode Desktop atau Mobile."}
          </p>
        </div>

        {status === "mounted" && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-pressed={viewport === "desktop"}
              className={`min-h-[44px] sm:min-h-[38px] px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
                viewport === "desktop"
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/[0.08] text-muted-foreground hover:text-foreground"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-pressed={viewport === "mobile"}
              className={`min-h-[44px] sm:min-h-[38px] px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-colors ${
                viewport === "mobile"
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/[0.08] text-muted-foreground hover:text-foreground"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setLoaded(false);
              }}
              aria-label="Tutup preview langsung"
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl inline-flex items-center justify-center border border-foreground/[0.08] text-muted-foreground hover:text-foreground"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {status === "idle" && (
        <div className="rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3">
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
            Preview dimuat saat diminta agar halaman tetap ringan. Klik tombol di bawah untuk memuat{" "}
            <span className="text-foreground font-medium">{cleanHost}</span>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleLoadPreview}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-all"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Muat Preview Langsung</span>
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
            >
              <span>Buka Tab Baru</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {status === "checking" && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] p-6 sm:p-8 min-h-[148px] flex items-center justify-center text-center"
        >
          <p className="text-xs sm:text-sm text-muted-foreground">
            Memeriksa ketersediaan preview untuk {cleanHost}...
          </p>
        </div>
      )}

      {status === "blocked" && (
        <div className="rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-9 h-9 rounded-xl border border-foreground/[0.08] bg-foreground/[0.04] flex items-center justify-center text-foreground">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="max-w-md">
            <p className="text-sm font-medium text-foreground mb-1">
              Preview dalam frame dibatasi oleh kebijakan keamanan situs
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="text-foreground font-medium">{cleanHost}</span> mengaktifkan proteksi{" "}
              <span className="text-foreground/90">X-Frame-Options / CSP</span> sehingga tidak dapat ditampilkan di dalam iframe. Buka langsung di tab baru untuk mencoba aplikasi secara penuh.
            </p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-all mt-1"
          >
            <span>Buka {title} di Tab Baru</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {status === "unreachable" && (
        <div
          role="alert"
          className="rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3"
        >
          <div className="max-w-md">
            <p className="text-sm font-medium text-foreground mb-1">
              Preview langsung sedang tidak dapat dijangkau
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Server tujuan (<span className="text-foreground font-medium">{cleanHost}</span>) tidak merespons atau sedang tidak aktif saat dicek.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
            <button
              type="button"
              onClick={handleLoadPreview}
              className="min-h-[44px] px-4 rounded-xl border border-foreground/[0.1] text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
            >
              Coba Lagi
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <span>Buka Tautan Langsung</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {status === "mounted" && (
        <div className="rounded-2xl border border-foreground/[0.1] bg-background/80 p-3 sm:p-4 flex flex-col items-center">
          <div
            className={`relative w-full overflow-hidden rounded-xl border border-foreground/[0.08] bg-background transition-all duration-300 ${
              viewport === "mobile"
                ? "max-w-[390px] h-[min(600px,70dvh)]"
                : "aspect-[16/10] min-h-[240px] sm:min-h-[340px]"
            }`}
          >
            {!loaded && (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 flex items-center justify-center bg-card/90 z-10 px-4 text-center"
              >
                <p className="text-xs text-muted-foreground">
                  Memuat preview langsung {title}...
                </p>
              </div>
            )}
            <iframe
              src={url}
              title={`Preview langsung ${title}`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>

          <p className="text-[11px] text-muted-foreground mt-3 text-center">
            Ingin layar lebih lega?{" "}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-foreground hover:opacity-80"
            >
              Buka di tab baru
            </a>
            .
          </p>
        </div>
      )}
    </div>
  );
}
