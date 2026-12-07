import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { X, RotateCcw, Pause, Play, Palette } from "lucide-react";
import {
  DEFAULT_STYLE_ID,
  PORTFOLIO_STYLES,
  getCurrentStyle,
  applyPortfolioStyle,
} from "@/lib/stylesConfig";
import { trapFocusKeyDown } from "@/lib/focusTrap";

const MODES = [
  { id: "terrain", label: "Terrain" },
  { id: "sphere", label: "Sphere" },
  { id: "torus", label: "Torus" },
];

export default function ShaderStudio() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeStyle, setActiveStyle] = useState(DEFAULT_STYLE_ID);
  const [mode, setMode] = useState("terrain");
  const [speed, setSpeed] = useState(0.45);
  const [amplitude, setAmplitude] = useState(2.0);
  const [opacity, setOpacity] = useState(0.08);
  const [paused, setPaused] = useState(false);
  const closeBtnRef = useRef(null);
  const lastFocusRef = useRef(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const syncState = () => {
      setActiveStyle(getCurrentStyle());
      setMode(
        window.__bgMode === "sphere" || window.__bgMode === "torus"
          ? window.__bgMode
          : "terrain"
      );
      setPaused(Boolean(window.__bgPaused));
      const cfg = window.__shaderConfig || {};
      const isDark = document.documentElement.classList.contains("dark");
      setSpeed(typeof cfg.speed === "number" ? cfg.speed : 0.45);
      setAmplitude(typeof cfg.amplitude === "number" ? cfg.amplitude : 2.0);
      setOpacity(typeof cfg.opacity === "number" ? cfg.opacity : isDark ? 0.08 : 0.06);
    };

    const onOpen = () => {
      lastFocusRef.current = document.activeElement;
      syncState();
      setIsOpen(true);
    };

    const onModeSync = (e) => {
      if (e.detail?.mode) setMode(e.detail.mode);
    };

    const onMotionSync = (e) => {
      setPaused(Boolean(e.detail?.paused));
    };

    const onStyleSync = (e) => {
      if (e.detail?.style) setActiveStyle(e.detail.style);
    };

    window.addEventListener("portfolio:open-shader-studio", onOpen);
    window.addEventListener("portfolio:bg-mode", onModeSync);
    window.addEventListener("portfolio:bg-motion", onMotionSync);
    window.addEventListener("portfolio:style-change", onStyleSync);
    return () => {
      window.removeEventListener("portfolio:open-shader-studio", onOpen);
      window.removeEventListener("portfolio:bg-mode", onModeSync);
      window.removeEventListener("portfolio:bg-motion", onMotionSync);
      window.removeEventListener("portfolio:style-change", onStyleSync);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lastFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  const emitConfig = (patch) => {
    window.dispatchEvent(new CustomEvent("portfolio:shader-config", { detail: patch }));
  };

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    window.dispatchEvent(new CustomEvent("portfolio:bg-mode", { detail: { mode: nextMode } }));
  };

  const handleTogglePause = () => {
    const next = !paused;
    setPaused(next);
    window.dispatchEvent(new CustomEvent("portfolio:bg-motion", { detail: { paused: next } }));
  };

  const handleStyleChange = (styleId) => {
    const applied = applyPortfolioStyle(styleId);
    setActiveStyle(applied);
  };

  const handleReset = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const defaultOpacity = isDark ? 0.08 : 0.06;
    setActiveStyle(applyPortfolioStyle(DEFAULT_STYLE_ID));
    setMode("terrain");
    setSpeed(0.45);
    setAmplitude(2.0);
    setOpacity(defaultOpacity);
    setPaused(false);
    window.dispatchEvent(new CustomEvent("portfolio:bg-mode", { detail: { mode: "terrain" } }));
    window.dispatchEvent(new CustomEvent("portfolio:bg-motion", { detail: { paused: false } }));
    emitConfig({ speed: 0.45, amplitude: 2.0, opacity: null });
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Studio Tema dan 3D Shader"
      onKeyDown={(e) => trapFocusKeyDown(e, e.currentTarget)}
      className="fixed inset-x-4 sm:inset-x-auto sm:right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[75] max-w-sm sm:w-[340px] mx-auto sm:mx-0 max-h-[84dvh] overflow-y-auto overscroll-contain rounded-2xl border border-foreground/[0.12] bg-card/95 shadow-2xl p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-foreground/[0.08]">
        <div className="flex items-center gap-2 min-w-0">
          <Palette className="w-4 h-4 text-foreground shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-xs font-semibold text-foreground tracking-tight">
              Studio Tema &amp; 3D
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Gaya visual, font, pet 3D, dan shader GPU
            </p>
          </div>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Tutup Studio Tema dan 3D"
          className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-xl inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <span className="block text-[11px] font-medium text-muted-foreground mb-2">
            Gaya Tampilan &amp; Tipografi
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {PORTFOLIO_STYLES.map((style) => {
              const selected = activeStyle === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  data-card-btn="true"
                  aria-pressed={selected}
                  onClick={() => handleStyleChange(style.id)}
                  className={`min-h-[48px] px-2.5 py-2 rounded-xl text-left border transition-colors ${
                    selected
                      ? "bg-foreground text-background border-foreground"
                      : "border-foreground/[0.1] text-foreground hover:border-foreground/30 hover:bg-foreground/[0.04]"
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-xs font-semibold leading-tight">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full border border-current/30 shrink-0"
                      style={{
                        backgroundColor:
                          resolvedTheme === "dark" ? style.swatchDark : style.swatchLight,
                      }}
                    />
                    <span className="truncate">{style.label}</span>
                  </span>
                  <span
                    className={`block text-[10px] mt-0.5 truncate ${
                      selected ? "opacity-80" : "text-muted-foreground"
                    }`}
                  >
                    {style.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <span className="block text-[11px] font-medium text-muted-foreground mb-2">
            Geometri Wireframe
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleModeChange(m.id)}
                  className={`min-h-[44px] sm:min-h-[34px] rounded-xl text-xs font-medium border transition-colors ${
                    active
                      ? "bg-foreground text-background border-foreground"
                      : "border-foreground/[0.08] text-muted-foreground hover:text-foreground hover:border-foreground/20"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="shader-speed" className="font-medium text-foreground">
              Kecepatan
            </label>
            <span className="tabular-nums text-muted-foreground">{speed.toFixed(2)}x</span>
          </div>
          <input
            id="shader-speed"
            type="range"
            min="0.1"
            max="1.2"
            step="0.05"
            value={speed}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setSpeed(v);
              emitConfig({ speed: v });
            }}
            className="w-full h-7 accent-foreground cursor-pointer"
          />
        </div>

        <div className={mode !== "terrain" ? "opacity-45" : ""}>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="shader-amp" className="font-medium text-foreground">
              Amplitudo Gelombang
            </label>
            <span className="tabular-nums text-muted-foreground">{amplitude.toFixed(1)}</span>
          </div>
          <input
            id="shader-amp"
            type="range"
            min="0.5"
            max="4.5"
            step="0.1"
            disabled={mode !== "terrain"}
            value={amplitude}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setAmplitude(v);
              emitConfig({ amplitude: v });
            }}
            className="w-full h-7 accent-foreground cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label htmlFor="shader-opacity" className="font-medium text-foreground">
              Opasitas Garis
            </label>
            <span className="tabular-nums text-muted-foreground">
              {Math.round(opacity * 100)}%
            </span>
          </div>
          <input
            id="shader-opacity"
            type="range"
            min="0.03"
            max="0.2"
            step="0.01"
            value={opacity}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setOpacity(v);
              emitConfig({ opacity: v });
            }}
            className="w-full h-7 accent-foreground cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-foreground/[0.08]">
          <button
            type="button"
            onClick={handleTogglePause}
            aria-pressed={paused}
            className="min-h-[44px] sm:min-h-[36px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 rounded-xl border border-foreground/[0.1] text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
          >
            {paused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Jalankan</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Jeda</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 rounded-xl border border-foreground/[0.1] text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
