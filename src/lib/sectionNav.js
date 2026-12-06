const SCROLL_TARGET_KEY = "portfolio:scroll-target";

export function scrollToSection(sectionId) {
  if (typeof window === "undefined") return;

  if (window.location.hash) {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {
      // Ignore history API restrictions.
    }
  }

  if (!sectionId || sectionId === "beranda") {
    document.documentElement.style.overflow = "";
    if (window.__lenis) {
      window.__lenis.start();
      window.__lenis.scrollTo(0, { duration: 1.0, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  document.documentElement.style.overflow = "";
  if (window.__lenis) {
    window.__lenis.start();
    window.__lenis.scrollTo(target, {
      offset: -72,
      duration: 1.0,
      force: true,
    });
  } else {
    target.scrollIntoView({ behavior: "auto", block: "start" });
  }

  if (sectionId === "konten-utama" && typeof target.focus === "function") {
    target.focus({ preventScroll: true });
  }
}

export function setPendingSectionScroll(sectionId) {
  if (!sectionId) return;
  try {
    sessionStorage.setItem(SCROLL_TARGET_KEY, sectionId);
  } catch {
    // Ignore storage failures in private browsing modes.
  }
}

export function consumePendingSectionScroll() {
  if (typeof window === "undefined") return null;
  try {
    const pending = sessionStorage.getItem(SCROLL_TARGET_KEY);
    if (pending) {
      sessionStorage.removeItem(SCROLL_TARGET_KEY);
      return pending;
    }
  } catch {
    // Ignore storage failures in private browsing modes.
  }
  return null;
}

export function navigateToSection(router, sectionId, options = {}) {
  const queryString = options.query ? `?${options.query}` : "";

  if (router.pathname === "/" && !queryString) {
    scrollToSection(sectionId);
    return;
  }

  setPendingSectionScroll(sectionId);
  router.push(`/${queryString}`);
}
