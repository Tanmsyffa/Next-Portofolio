import React, { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";

function EnhancedScrollMedia({ activeStyle, className, intensity, children }) {
  const frameRef = useRef(null);
  const [motionState, setMotionState] = useState({ enabled: false, isMobile: false });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setMotionState({
        enabled: !mq.matches,
        isMobile: window.innerWidth < 1024,
      });
    };
    update();
    mq.addEventListener?.("change", update);
    window.addEventListener("resize", update);
    return () => {
      mq.removeEventListener?.("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const shift = Math.round((motionState.isMobile ? 9 : 16) * intensity);
  const y = useTransform(scrollYProgress, [0, 1], [-shift, shift]);
  const nailongY = useTransform(scrollYProgress, [0, 1], [-shift * 0.6, shift * 0.6]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    activeStyle === "kinetic"
      ? motionState.isMobile
        ? [1.08, 1.03, 1.0]
        : [1.12, 1.04, 1.0]
      : motionState.isMobile
      ? [1.07, 1.02, 1.05]
      : [1.1, 1.03, 1.08]
  );
  const nailongScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.07]);

  return (
    <div ref={frameRef} className={`overflow-hidden ${className}`}>
      <m.div
        initial={motionState.enabled ? { opacity: 0, scale: 1.05 } : false}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: motionState.enabled ? 0.6 : 0, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-full"
      >
        <m.div
          style={
            motionState.enabled
              ? activeStyle === "nailong"
                ? { y: nailongY, scale: nailongScale }
                : { y, scale }
              : undefined
          }
          className="relative w-full h-full will-change-transform"
        >
          {children}
        </m.div>
      </m.div>
    </div>
  );
}

/**
 * Scroll-synchronized media wrapper for the three motion-led portfolio styles.
 * Works smoothly across desktop, tablet, and mobile (GPU transform only),
 * and disables automatically under prefers-reduced-motion.
 */
export default function ScrollMediaFrame({
  activeStyle,
  className = "",
  intensity = 1,
  children,
}) {
  if (activeStyle !== "cinematic" && activeStyle !== "kinetic" && activeStyle !== "nailong") {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <EnhancedScrollMedia
      key={activeStyle}
      activeStyle={activeStyle}
      className={className}
      intensity={intensity}
    >
      {children}
    </EnhancedScrollMedia>
  );
}
