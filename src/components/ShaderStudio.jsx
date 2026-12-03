import React, { useState, useEffect, useRef } from "react";
import { X, RotateCcw, Pause, Play, Sliders } from "lucide-react";

const MODES = [
  { id: "terrain", label: "Terrain" },
  { id: "sphere", label: "Sphere" },
  { id: "torus", label: "Torus" },
];

export default function ShaderStudio() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState("terrain");
  const [speed, setSpeed] = useState(0.45);
  const [amplitude, setAmplitude] = useState(2.0);
  const [opacity, setOpacity] = useState(0.08);
  const [paused, setPaused] = useState(false);
  const closeBtnRef = useRef(null);
  const lastFocusRef = useRef(null);

  useEffect(() => {
    const syncState = () => {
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

    window.addEventListener("portfolio:open-shader-studio", onOpen);
    window.addEventListener("portfolio:bg-mode", onModeSync);
    window.addEventListener("portfolio:bg-motion", onMotionSync);
    return () => {
      window.removeEventListener("portfolio:open-shader-studio", onOpen);
      window.removeEventListener("portfolio:bg-mode", onModeSync);
      window.removeEventListener("portfolio:bg-motion", onMotionSync);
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

  const handleReset = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const defaultOpacity = isDark ? 0.08 : 0.06;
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
      aria-label="Live 3D Shader Studio"
      className="fixed inset-x-4 sm:inset-x-auto sm:right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[75] max-w-sm sm:w-80 mx-auto sm:mx-0 max-h-[82dvh] overflow-y-auto overscroll-contain rounded-2xl border border-foreground/[0.12] bg-card/95 shadow-2xl p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-foreground/[0.08]">
        <div className="flex items-center gap-2 min-w-0">
          <Sliders className="w-4 h-4 text-foreground shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-xs font-semibold text-foreground tracking-tight">
              3D GLSL Shader Studio
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Kontrol uniform GPU secara real-time
            </p>
          </div>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Tutup 3D Shader Studio"
          className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-xl inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-4">
        {/* Geometry Mode */}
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

        {/* Speed */}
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

        {/* Amplitude (Terrain only) */}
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

        {/* Opacity */}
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

        {/* Actions */}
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
