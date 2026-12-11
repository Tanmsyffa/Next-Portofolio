import React, { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";

function CinematicScrollWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  const y = useTransform(progress, range, ["0.32em", "0em"]);
  return <m.span style={{ opacity, y }} className="inline-block mr-[0.26em] will-change-[opacity,transform]">{word}</m.span>;
}

/**
 * Scroll-illuminated word-by-word reveal inspired by ori-koji-global.webflow.io.
 * Falls back immediately to full opacity under prefers-reduced-motion.
 */
export function CinematicRevealText({ text, className = "", as = "h2", immediate = false }) {
  const ref = useRef(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: immediate ? ["start 0.98", "start 0.25"] : ["start 0.95", "start 0.62"],
  });

  const Tag = as;
  const words = text.split(" ");

  if (reduced) {
    return (
      <Tag ref={ref} className={className}>
        {text}
      </Tag>
    );
  }

  if (immediate) {
    return (
      <Tag ref={ref} className={className} aria-label={text}>
        {words.map((word, idx) => (
          <m.span
            key={`${word}-${idx}`}
            aria-hidden="true"
            initial={{ opacity: 0.16, y: "0.45em" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block mr-[0.26em] will-change-transform"
          >
            {word}
          </m.span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, idx) => {
          const start = idx / words.length;
          const end = Math.min(1, start + 1 / Math.max(words.length * 0.65, 1));
          return (
            <CinematicScrollWord
              key={`${word}-${idx}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </span>
    </Tag>
  );
}

/**
 * Kinetic character-by-character typewriter reveal inspired by calumcc.webflow.io.
 * Reserves full line height with a hidden twin to guarantee zero layout shift (0 CLS).
 */
export function KineticTypewriterText({ text, className = "", as = "h1" }) {
  const [visibleCount, setVisibleCount] = useState(text.length);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCount(text.length);
      setDone(true);
      return;
    }

    setVisibleCount(0);
    setDone(false);
    let current = 0;
    const stepMs = Math.max(16, Math.min(28, Math.floor(1050 / Math.max(text.length, 1))));
    const timer = window.setInterval(() => {
      current += 2;
      if (current >= text.length) {
        setVisibleCount(text.length);
        setDone(true);
        window.clearInterval(timer);
      } else {
        setVisibleCount(current);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [text]);

  const Tag = as;

  return (
    <Tag className={`relative ${className}`} aria-label={text}>
      <span aria-hidden="true" className="opacity-0 select-none pointer-events-none block">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0 block">
        {text.slice(0, visibleCount)}
        {!done && (
          <span className="inline-block w-[0.08em] h-[0.88em] bg-[#cc2417] ml-1 align-middle animate-pulse" />
        )}
      </span>
    </Tag>
  );
}

/**
 * Masked editorial line slide-up reveal for Kinetic Studio section headings.
 */
export function KineticMaskHeading({ text, className = "", as = "h2" }) {
  const Tag = as;
  return (
    <Tag className={`${className} overflow-hidden`}>
      <m.span
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        {text}
      </m.span>
    </Tag>
  );
}
