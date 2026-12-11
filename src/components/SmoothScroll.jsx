import React, { useEffect } from "react";
import { useRouter } from "next/router";
import Lenis from "lenis";
import { consumePendingSectionScroll, scrollToSection } from "@/lib/sectionNav";
import { usePortfolioStyle } from "@/lib/usePortfolioStyle";

export default function SmoothScroll({ children }) {
  const router = useRouter();
  const activeStyle = usePortfolioStyle();

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !["cinematic", "kinetic", "nailong"].includes(activeStyle);

    let lenis = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({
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
      window.__lenis = lenis;
    }

    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"], a[href^="/#"]');
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;
      if (href.startsWith("/#") && window.location.pathname !== "/") return;

      const hash = href.startsWith("/#") ? href.slice(1) : href;
      if (hash.startsWith("#") && hash.length > 1) {
        const sectionId = hash.slice(1);
        if (document.getElementById(sectionId)) {
          e.preventDefault();
          scrollToSection(sectionId);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });

    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
      if (lenis) {
        lenis.destroy();
        delete window.__lenis;
      }
    };
  }, [activeStyle]);

  // Resolve cross-page section scrolls and clean any legacy hash URLs on /
  useEffect(() => {
    if (!router.isReady || router.pathname !== "/") return;

    const pendingSection = consumePendingSectionScroll();
    const rawHash =
      typeof window !== "undefined" && window.location.hash.length > 1
        ? window.location.hash.slice(1)
        : null;
    const hasTechFilter = typeof router.query.tech === "string" && router.query.tech.trim().length > 0;
    const targetSection = pendingSection || rawHash || (hasTechFilter ? "proyek" : null);

    if (!targetSection) return;

    const timer = window.setTimeout(() => {
      scrollToSection(targetSection);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [router.isReady, router.pathname, router.asPath, router.query.tech]);

  return <>{children}</>;
}
