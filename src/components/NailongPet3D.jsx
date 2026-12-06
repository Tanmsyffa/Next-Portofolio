import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import { getCurrentStyle } from "@/lib/stylesConfig";

const POSES = {
  wave: {
    src: "/images/nailong/wave.png",
    alt: "Nailong 3D melambai menyapa pengunjung",
  },
  idle: {
    src: "/images/nailong/idle.png",
    alt: "Nailong 3D tersenyum ramah",
  },
  cheer: {
    src: "/images/nailong/cheer.png",
    alt: "Nailong 3D mengangkat kedua tangan dengan gembira",
  },
  playful: {
    src: "/images/nailong/playful.png",
    alt: "Nailong 3D berekspresi ceria menjulurkan lidah",
  },
};

const INTERACT_CYCLE = [
  {
    pose: "cheer",
    message: "Yeay! Cek 18 proyek web & Android Sultan di bawah ya!",
  },
  {
    pose: "playful",
    message: "Hehe, coba buka Lab Eksplorasi untuk Peta Relasi & Stack Match!",
  },
  {
    pose: "wave",
    message: "Tekan Ctrl+K kapan saja untuk lompat cepat ke proyek atau ganti tema!",
  },
  {
    pose: "cheer",
    message: "Halo! Aku Nailong, selamat datang di portofolio Sultan!",
  },
];

export default function NailongPet3D() {
  const [active, setActive] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pose, setPose] = useState("wave");
  const [message, setMessage] = useState("Halo! Aku Nailong, selamat datang di portofolio Sultan!");
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const [bounceTick, setBounceTick] = useState(0);
  const cycleIndexRef = useRef(0);
  const idleTimerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(smoothX, [-1, 1], [-14, 14]);
  const rotateX = useTransform(smoothY, [-1, 1], [10, -10]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onMqChange);
    return () => mq.removeEventListener?.("change", onMqChange);
  }, []);

  useEffect(() => {
    const syncStyle = (nextStyle) => {
      const styleId = nextStyle || getCurrentStyle();
      const isNailong = styleId === "nailong";
      setActive(isNailong);
      if (isNailong) {
        setMinimized(false);
        setBubbleVisible(true);
        setPose("wave");
        setMessage("Halo! Aku Nailong, selamat datang di portofolio Sultan!");
        setBounceTick((n) => n + 1);
      }
    };

    syncStyle();
    const onStyleChange = (e) => syncStyle(e.detail?.style);
    window.addEventListener("portfolio:style-change", onStyleChange);
    return () => window.removeEventListener("portfolio:style-change", onStyleChange);
  }, []);

  useEffect(() => {
    if (!active || minimized || paused || reducedMotion) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const onMouseMove = (e) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      mouseX.set(0);
      mouseY.set(0);
    };
  }, [active, minimized, paused, reducedMotion, mouseX, mouseY]);

  // Return calmly to idle after welcome or reaction pose
  useEffect(() => {
    if (!active || minimized || pose === "idle") return;
    clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setPose("idle");
    }, 3400);
    return () => clearTimeout(idleTimerRef.current);
  }, [active, minimized, pose, bounceTick]);

  // Gentle occasional lively pose while idle
  useEffect(() => {
    if (!active || minimized || paused || reducedMotion) return;
    const interval = setInterval(() => {
      setPose((current) => {
        if (current !== "idle") return current;
        return Math.random() > 0.5 ? "wave" : "playful";
      });
    }, 11000);
    return () => clearInterval(interval);
  }, [active, minimized, paused, reducedMotion]);

  if (!active) return null;

  const motionEnabled = !paused && !reducedMotion;

  const handleInteract = () => {
    const next = INTERACT_CYCLE[cycleIndexRef.current % INTERACT_CYCLE.length];
    cycleIndexRef.current += 1;
    setPose(next.pose);
    setMessage(next.message);
    setBubbleVisible(true);
    setBounceTick((n) => n + 1);
  };

  if (minimized) {
    return (
      <div className="no-print fixed right-3 sm:right-5 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[60]">
        <button
          type="button"
          onClick={() => {
            setMinimized(false);
            setBubbleVisible(true);
            setPose("wave");
            setBounceTick((n) => n + 1);
          }}
          className="min-h-[44px] pl-1.5 pr-3.5 py-1 rounded-full bg-card text-foreground border border-foreground/20 shadow-lg inline-flex items-center gap-2 text-xs font-semibold hover:bg-secondary active:scale-[0.97] transition-all"
          aria-label="Tampilkan kembali pet 3D Nailong"
        >
          <span className="relative w-8 h-8 rounded-full overflow-hidden bg-secondary shrink-0">
            <Image
              src={POSES.wave.src}
              alt=""
              fill
              className="object-contain"
              sizes="32px"
            />
          </span>
          <span>Nailong 3D</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Maskot 3D Nailong penyambut pengunjung"
      className="no-print fixed right-3 sm:right-5 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[60] flex flex-col items-end pointer-events-none"
    >
      {bubbleVisible && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-auto mb-1 max-w-[232px] sm:max-w-[264px] rounded-2xl border border-foreground/15 bg-card text-foreground shadow-lg px-3.5 py-2.5 text-xs leading-relaxed"
        >
          <div className="flex items-start justify-between gap-1.5">
            <p className="font-medium">{message}</p>
            <button
              type="button"
              onClick={() => setBubbleVisible(false)}
              aria-label="Tutup balon sapaan Nailong"
              className="min-w-[44px] min-h-[44px] sm:min-w-[28px] sm:min-h-[28px] -mr-2 -my-1.5 sm:-mr-1 sm:-my-0.5 rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-foreground shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="pointer-events-auto relative flex flex-col items-end">
        <button
          type="button"
          onClick={handleInteract}
          onMouseEnter={() => {
            if (pose === "idle") setPose("wave");
          }}
          aria-label="Ketuk Nailong 3D untuk menyapa"
          className="rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground cursor-pointer bg-transparent p-0"
          style={{ perspective: 720 }}
        >
          <m.div
            key={bounceTick}
            initial={motionEnabled ? { scale: 0.92, y: 8 } : false}
            animate={
              motionEnabled
                ? {
                    scale: [0.94, 1.07, 0.97, 1],
                    y: [6, -10, 0],
                  }
                : { scale: 1, y: 0 }
            }
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            style={
              motionEnabled
                ? { rotateX, rotateY, transformStyle: "preserve-3d" }
                : undefined
            }
            className="relative w-[132px] h-[132px] sm:w-[164px] sm:h-[164px]"
          >
            <m.div
              animate={
                motionEnabled
                  ? {
                      y: [0, -5, 0],
                      scaleY: [1, 1.025, 1],
                    }
                  : { y: 0, scaleY: 1 }
              }
              transition={
                motionEnabled
                  ? {
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0 }
              }
              className="relative w-full h-full drop-shadow-[0_12px_16px_rgba(43,29,18,0.22)]"
            >
              {Object.entries(POSES).map(([key, item]) => (
                <Image
                  key={key}
                  src={item.src}
                  alt={pose === key ? item.alt : ""}
                  aria-hidden={pose !== key}
                  fill
                  priority={key === "wave"}
                  sizes="(max-width: 640px) 132px, 164px"
                  className={`object-contain transition-opacity duration-200 select-none ${
                    pose === key ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
            </m.div>
          </m.div>
        </button>

        <div className="flex items-center gap-1.5 -mt-1 mr-1">
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? "Jalankan animasi Nailong 3D" : "Jeda animasi Nailong 3D"}
            className="min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] rounded-full border border-foreground/20 bg-card/95 text-foreground inline-flex items-center justify-center shadow-sm hover:bg-secondary transition-colors"
          >
            {paused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Sembunyikan sementara Nailong 3D"
            className="min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] rounded-full border border-foreground/20 bg-card/95 text-foreground inline-flex items-center justify-center shadow-sm hover:bg-secondary transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
