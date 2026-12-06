import React, { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
      infinite: false,
    });

    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"], a[href^="/#"]');
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;
      if (href.startsWith("/#") && window.location.pathname !== "/") return;

      const hash = href.startsWith("/#") ? href.slice(1) : href;
      if (hash.startsWith("#") && hash.length > 1) {
        const targetElement = document.querySelector(hash);
        if (targetElement) {
          e.preventDefault();
          document.documentElement.style.overflow = "";
          lenis.start();
          lenis.scrollTo(targetElement, {
            offset: -72,
            duration: 1.1,
            force: true,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
          if (hash === "#konten-utama" && typeof targetElement.focus === "function") {
            targetElement.focus({ preventScroll: true });
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });
    window.__lenis = lenis;

    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return <>{children}</>;
}
