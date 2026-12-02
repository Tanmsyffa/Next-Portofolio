import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

const navItems = [
  { label: "Tentang", href: "#tentang" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kemampuan", href: "#kemampuan" },
  { label: "Kontak", href: "#kontak" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButtonRef = useRef(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveSection("");
        return;
      }

      const sections = navItems.map((item) => item.href.substring(1));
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

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (isMenuOpen) {
      window.__lenis?.stop();
    } else {
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [isMenuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link
            href="#beranda"
            onClick={closeMenu}
            className="min-h-[44px] inline-flex items-center group min-w-0"
          >
            <span className="font-bold text-sm sm:text-base text-foreground tracking-tight group-hover:text-accent transition-colors truncate sm:hidden">
              {personalInfo.brandName}
            </span>
            <span className="hidden sm:inline font-bold text-base lg:text-lg text-foreground tracking-tight group-hover:text-accent transition-colors">
              {personalInfo.name}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3 py-2 text-sm rounded-md transition-colors ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary active:scale-[0.97] border border-border transition-all"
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
              href="#kontak"
              className="hidden md:inline-flex items-center justify-center min-h-[38px] px-3.5 rounded-md text-xs font-semibold bg-foreground text-background hover:opacity-90 active:scale-[0.98] transition-all"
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
              className="md:hidden min-h-[44px] px-3 rounded-md inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-foreground bg-card/80 hover:bg-secondary active:scale-[0.97] border border-border transition-all"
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
      </header>

      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi seluler"
          className="fixed inset-0 top-14 z-40 md:hidden bg-background/95 backdrop-blur-md flex flex-col justify-between pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] px-5 overflow-y-auto"
        >
          <nav className="flex flex-col divide-y divide-border border-t border-b border-border" aria-label="Navigasi seluler">
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`min-h-[56px] flex items-center justify-between py-3 text-xl font-bold transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-foreground hover:text-accent"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-3 pt-6">
            <p className="text-xs font-mono text-muted-foreground break-all">
              {personalInfo.contact.email}
            </p>
            <Link
              href="#kontak"
              onClick={closeMenu}
              className="min-h-[48px] inline-flex items-center justify-center rounded-md bg-foreground text-background font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition-all"
            >
              Hubungi Sekarang
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
