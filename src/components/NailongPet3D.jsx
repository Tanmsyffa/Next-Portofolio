import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import { getCurrentStyle } from "@/lib/stylesConfig";
import { projects } from "@/data/portfolioData";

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
    message: `Yeay! Cek ${projects.length} proyek web & Android Sultan di bawah ya!`,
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
  const [bouncing, setBouncing] = useState(false);
  const cycleIndexRef = useRef(0);
  const idleTimerRef = useRef(null);
  const bounceTimerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [8, -8]);

  const triggerBounce = () => {
    clearTimeout(bounceTimerRef.current);
    setBouncing(true);
    bounceTimerRef.current = setTimeout(() => {
      setBouncing(false);
    }, 260);
  };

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
        triggerBounce();
      }
    };

    syncStyle();
    const onStyleChange = (e) => syncStyle(e.detail?.style);
    window.addEventListener("portfolio:style-change", onStyleChange);
    return () => {
      window.removeEventListener("portfolio:style-change", onStyleChange);
      clearTimeout(bounceTimerRef.current);
    };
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
    if (!active || minimized || paused || reducedMotion || pose === "idle") return;
    clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setPose("idle");
    }, 3400);
    return () => clearTimeout(idleTimerRef.current);
  }, [active, minimized, paused, reducedMotion, pose, message]);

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
    triggerBounce();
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
            triggerBounce();
          }}
          className="min-h-[44px] pl-1.5 pr-3.5 py-1 rounded-full bg-card text-foreground border-2 border-amber-400/60 dark:border-amber-400/35 shadow-lg inline-flex items-center gap-2 text-xs font-semibold hover:bg-secondary active:scale-[0.97] transition-all"
          aria-label="Tampilkan kembali pet 3D Nailong"
        >
          <span className="relative block w-8 h-8 rounded-full overflow-hidden bg-secondary shrink-0">
            <img
              src={POSES.wave.src}
              alt=""
              width={32}
              height={32}
              loading="eager"
              decoding="async"
              draggable={false}
              className="w-full h-full object-contain"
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
          className="pointer-events-auto mb-1.5 max-w-[236px] sm:max-w-[268px] rounded-2xl border-2 border-amber-400/60 dark:border-amber-400/35 bg-card text-foreground shadow-lg px-3.5 py-2.5 text-xs leading-relaxed"
        >
          <div className="flex items-start justify-between gap-1.5">
            <p className="font-medium">{message}</p>
            <button
              type="button"
              onClick={() => setBubbleVisible(false)}
              aria-label="Tutup balon sapaan Nailong"
              className="min-w-[44px] min-h-[44px] sm:min-w-[26px] sm:min-h-[26px] -mr-2 -my-1.5 sm:-mr-1 sm:-my-0.5 rounded-full inline-flex items-center justify-center text-muted-foreground hover:text-foreground shrink-0"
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
          className="block rounded-3xl border-0 shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground cursor-pointer bg-transparent p-0"
          style={{ perspective: 720 }}
        >
          <m.div
            animate={
              motionEnabled
                ? bouncing
                  ? { scaleX: [1, 0.9, 1.06, 1], scaleY: [1, 1.12, 0.96, 1], y: [0, -12, 2, 0], rotateZ: [0, -3, 2, 0] }
                  : { scaleX: 1, scaleY: 1, y: 0, rotateZ: 0 }
                : { scaleX: 1, scaleY: 1, y: 0, rotateZ: 0 }
            }
            transition={bouncing ? { duration: 0.46, times: [0, 0.35, 0.7, 1], ease: [0.2, 0.8, 0.2, 1] } : { type: "spring", stiffness: 320, damping: 22 }}
            style={motionEnabled ? { rotateX, rotateY } : undefined}
            className="relative block w-[132px] h-[132px] sm:w-[164px] sm:h-[164px]"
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
              className="relative block w-full h-full"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.img
                  key={pose}
                  src={POSES[pose].src}
                  alt={POSES[pose].alt}
                  width={164}
                  height={164}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  initial={motionEnabled ? { opacity: 0, scale: 0.92, y: 5 } : false}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={motionEnabled ? { opacity: 0, scale: 1.04, y: -3 } : { opacity: 0 }}
                  transition={{ duration: motionEnabled ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-contain select-none drop-shadow-[0_12px_14px_rgba(43,29,18,0.28)]"
                />
              </AnimatePresence>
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
