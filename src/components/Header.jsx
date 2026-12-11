import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Search, Palette } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { trapFocusKeyDown } from "@/lib/focusTrap";
import { navigateToSection } from "@/lib/sectionNav";

const navItems = [
  { label: "Tentang", href: "/", section: "tentang" },
  { label: "Proyek", href: "/", section: "proyek", routePrefix: "/proyek" },
  { label: "Kemampuan", href: "/", section: "kemampuan" },
  { label: "Eksplorasi", href: "/eksplorasi", routePrefix: "/eksplorasi" },
  { label: "Catatan", href: "/tulisan", routePrefix: "/tulisan" },
  { label: "CV", href: "/cv", routePrefix: "/cv" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef(null);
  const progressRef = useRef(null);
  const verticalProgressRef = useRef(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (verticalProgressRef.current) {
        verticalProgressRef.current.style.transform = `scaleY(${ratio})`;
      }

      if (window.location.pathname !== "/" || window.scrollY < 120) {
        setActiveSection("");
        return;
      }

      const sections = ["tentang", "proyek", "kemampuan", "layanan", "kontak"];
      const scrollPos = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [router.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    document.documentElement.style.overflow = "hidden";
    document.documentElement.dataset.navOpen = "true";

    const frame = requestAnimationFrame(() => {
      const firstLink = document.querySelector("#mobile-nav-drawer a[href]");
      firstLink?.focus?.();
    });

    const handleDrawerKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleDrawerKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleDrawerKeyDown);
      document.documentElement.style.overflow = "";
      delete document.documentElement.dataset.navOpen;
    };
  }, [isMenuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const openCommandPalette = () => {
    setIsMenuOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-command-palette"));
  };

  const openStyleStudio = () => {
    setIsMenuOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-shader-studio"));
  };

  const isNavItemActive = (item) => {
    if (item.routePrefix && router.pathname.startsWith(item.routePrefix)) {
      return true;
    }
    if (router.pathname === "/" && item.section && activeSection === item.section) {
      return true;
    }
    return false;
  };

  const handleSectionLink = (e, sectionId) => {
    if (!sectionId) {
      closeMenu();
      return;
    }
    e.preventDefault();
    closeMenu();
    navigateToSection(router, sectionId);
  };

  return (
    <>
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-foreground focus:text-background focus:text-sm focus:font-medium"
      >
        Lewati ke konten utama
      </a>
      <header className="fixed top-0 inset-x-0 z-50 bg-background/85 backdrop-blur-md border-b border-foreground/[0.07] transition-colors">
        <div className="motion-header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            onClick={(e) => handleSectionLink(e, "beranda")}
            className="min-h-[44px] inline-flex items-center group min-w-0"
          >
            <span className="brand-short font-semibold text-sm sm:text-base text-foreground tracking-tight group-hover:opacity-75 transition-opacity truncate lg:hidden">
              {personalInfo.brandName}
            </span>
            <span className="brand-full hidden lg:inline font-semibold text-base text-foreground tracking-tight group-hover:opacity-75 transition-opacity whitespace-nowrap">
              {personalInfo.name}
            </span>
          </Link>

          <nav className="primary-nav hidden md:flex items-center gap-0.5" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={item.section ? (e) => handleSectionLink(e, item.section) : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-2 lg:px-2.5 py-2 text-[13px] lg:text-sm whitespace-nowrap rounded-xl transition-colors ${
                    isActive
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground font-normal"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[13px] h-px bg-foreground"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Buka pencarian cepat (Ctrl+K)"
              className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[38px] sm:px-3 rounded-xl inline-flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] active:scale-[0.97] border border-foreground/[0.08] transition-all"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Cari</span>
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] rounded-md bg-foreground/[0.06] text-muted-foreground">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={openStyleStudio}
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] active:scale-[0.97] border border-foreground/[0.08] transition-all"
              aria-label="Pilih gaya tema & studio 3D"
            >
              <Palette className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] active:scale-[0.97] border border-foreground/[0.08] transition-all"
              aria-label={
                mounted
                  ? resolvedTheme === "dark"
                    ? "Ganti ke mode terang"
                    : "Ganti ke mode gelap"
                  : "Ganti tema"
              }
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <Link
              id="header-contact-link"
              href="/"
              onClick={(e) => handleSectionLink(e, "kontak")}
              className="hidden md:inline-flex items-center justify-center min-h-[38px] px-4 rounded-xl text-xs font-medium bg-foreground text-background hover:opacity-90 active:scale-[0.98] transition-all"
            >
              Kontak
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              id="style-menu-trigger"
              className="md:hidden min-h-[44px] px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-medium text-foreground bg-card/70 hover:bg-foreground/[0.06] active:scale-[0.97] border border-foreground/[0.08] transition-all"
            >
              {isMenuOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Tutup</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          ref={progressRef}
          aria-hidden="true"
          className="header-scroll-bar h-px w-full bg-foreground/45 origin-left will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      <div
        ref={verticalProgressRef}
        aria-hidden="true"
        className="style-vertical-rail hidden fixed top-0 right-0 bottom-0 w-1 origin-top z-[55] pointer-events-none will-change-transform"
        style={{ transform: "scaleY(0)" }}
      />

      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          onKeyDown={(e) => trapFocusKeyDown(e, e.currentTarget)}
          className="motion-nav-drawer fixed inset-x-0 top-14 sm:top-16 bottom-0 z-40 h-auto md:hidden bg-background/95 backdrop-blur-md flex flex-col justify-start gap-8 pt-6 sm:pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] px-5 overflow-x-hidden overflow-y-auto overscroll-y-contain touch-pan-y"
        >
          <nav
            className="flex min-h-max flex-col divide-y divide-foreground/[0.07] border-t border-b border-foreground/[0.07]"
            aria-label="Navigasi utama"
          >
            {navItems.map((item, idx) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleSectionLink(e, item.section)}
                  className={`min-h-[48px] sm:min-h-[52px] flex items-center justify-between py-2.5 text-lg sm:text-xl font-semibold tracking-tight transition-opacity ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-2">
            <p className="text-xs text-muted-foreground break-all">
              {personalInfo.contact.email}
            </p>
            <Link
              href="/"
              onClick={(e) => handleSectionLink(e, "kontak")}
              className="min-h-[48px] inline-flex items-center justify-center rounded-xl bg-foreground text-background font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all"
            >
              Hubungi Sekarang
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
