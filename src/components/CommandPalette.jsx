import React, { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import {
  Search,
  X,
  ArrowUpRight,
  Compass,
  FolderCode,
  Sun,
  Moon,
  Pause,
  Play,
  Copy,
  Check,
  Github,
  Linkedin,
  FileText,
  Layers,
  BookOpen,
  Sliders,
  Terminal,
  Network,
  Palette,
} from "lucide-react";
import { personalInfo, projects } from "@/data/portfolioData";
import { technicalNotes } from "@/data/notesData";
import { trapFocusKeyDown } from "@/lib/focusTrap";
import { PORTFOLIO_STYLES, applyPortfolioStyle } from "@/lib/stylesConfig";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [bgPaused, setBgPaused] = useState(false);
  const [bgMode, setBgMode] = useState("terrain");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocusRef = useRef(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setBgPaused(Boolean(window.__bgPaused));
    setBgMode(
      window.__bgMode === "sphere" || window.__bgMode === "torus"
        ? window.__bgMode
        : "terrain"
    );

    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => {
          if (!prev) lastFocusRef.current = document.activeElement;
          return !prev;
        });
      }
    };

    const handleOpenEvent = () => {
      lastFocusRef.current = document.activeElement;
      setIsOpen(true);
    };

    const handleMotionSync = (e) => {
      setBgPaused(Boolean(e.detail?.paused));
    };

    const handleModeSync = (e) => {
      const m = e.detail?.mode;
      setBgMode(m === "sphere" || m === "torus" ? m : "terrain");
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("portfolio:open-command-palette", handleOpenEvent);
    window.addEventListener("portfolio:bg-motion", handleMotionSync);
    window.addEventListener("portfolio:bg-mode", handleModeSync);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("portfolio:open-command-palette", handleOpenEvent);
      window.removeEventListener("portfolio:bg-motion", handleMotionSync);
      window.removeEventListener("portfolio:bg-mode", handleModeSync);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    setQuery("");
    setActiveIndex(0);
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      lastFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  const navigateToSection = (hash) => {
    setIsOpen(false);
    if (router.pathname === "/") {
      const target = document.querySelector(hash);
      if (target) {
        requestAnimationFrame(() => {
          if (window.__lenis) {
            window.__lenis.start();
            window.__lenis.scrollTo(target, { offset: -72, duration: 1, force: true });
          } else {
            target.scrollIntoView({ behavior: "auto", block: "start" });
          }
        });
      }
    } else {
      router.push(`/${hash}`);
    }
  };

  const copyEmail = async () => {
    const email = personalInfo.contact.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
      setIsOpen(false);
    }, 800);
  };

  const allItems = useMemo(() => {
    const githubSocial = personalInfo.socials.find((s) => s.id === "github");
    const linkedinSocial = personalInfo.socials.find((s) => s.id === "linkedin");

    const navActions = [
      {
        id: "nav-beranda",
        group: "Navigasi",
        label: "Beranda",
        keywords: "home hero awal",
        icon: Compass,
        action: () => navigateToSection("#beranda"),
      },
      {
        id: "nav-tentang",
        group: "Navigasi",
        label: "Tentang Saya",
        keywords: "about pendidikan pengalaman bio",
        icon: Compass,
        action: () => navigateToSection("#tentang"),
      },
      {
        id: "nav-proyek",
        group: "Navigasi",
        label: "Proyek Pilihan",
        keywords: "projects portfolio karya",
        icon: Compass,
        action: () => navigateToSection("#proyek"),
      },
      {
        id: "nav-kemampuan",
        group: "Navigasi",
        label: "Kemampuan Teknis",
        keywords: "skills teknologi stack",
        icon: Compass,
        action: () => navigateToSection("#kemampuan"),
      },
      {
        id: "nav-layanan",
        group: "Navigasi",
        label: "Layanan & Alur Kerja",
        keywords: "services freelance kolaborasi alur kerja",
        icon: Compass,
        action: () => navigateToSection("#layanan"),
      },
      {
        id: "nav-tulisan",
        group: "Navigasi",
        label: "Catatan Teknis (/tulisan)",
        keywords: "blog tulisan notes arsitektur artikel",
        icon: BookOpen,
        action: () => {
          setIsOpen(false);
          router.push("/tulisan");
        },
      },
      {
        id: "nav-eksplorasi",
        group: "Navigasi",
        label: "Lab Eksplorasi: Peta, Stack Match & Q&A (/eksplorasi)",
        keywords: "peta graph constellation stack match tanya assistant eksplorasi",
        icon: Network,
        action: () => {
          setIsOpen(false);
          router.push("/eksplorasi");
        },
      },
      {
        id: "nav-kontak",
        group: "Navigasi",
        label: "Kontak",
        keywords: "contact email pesan",
        icon: Compass,
        action: () => navigateToSection("#kontak"),
      },
    ];

    const quickActions = [
      {
        id: "act-cv",
        group: "Aksi Cepat",
        label: "Buka CV / Cetak PDF (/cv)",
        keywords: "cv resume pdf cetak print",
        icon: FileText,
        action: () => {
          setIsOpen(false);
          router.push("/cv");
        },
      },
      {
        id: "act-theme",
        group: "Aksi Cepat",
        label: resolvedTheme === "dark" ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap",
        keywords: "theme dark light tema mode",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          setIsOpen(false);
        },
      },
      ...PORTFOLIO_STYLES.map((style) => ({
        id: `act-style-${style.id}`,
        group: "Aksi Cepat",
        label: `Gaya Tampilan: ${style.label} (${style.subtitle})`,
        keywords: `style tema ganti ${style.id} ${style.label} ${style.subtitle} ${style.keywords || ""}`,
        icon: Palette,
        action: () => {
          applyPortfolioStyle(style.id);
          setIsOpen(false);
        },
      })),
      {
        id: "act-shader-studio",
        group: "Aksi Cepat",
        label: "Buka 3D GLSL Shader Studio",
        keywords: "shader 3d glsl studio wireframe speed amplitude torus sphere",
        icon: Sliders,
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("portfolio:open-shader-studio"));
        },
      },
      {
        id: "act-cli",
        group: "Aksi Cepat",
        label: "Buka Interactive CLI (Pintasan: `)",
        keywords: "cli terminal console shell command",
        icon: Terminal,
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("portfolio:open-cli"));
        },
      },
      {
        id: "act-bg-mode",
        group: "Aksi Cepat",
        label: `Ganti Geometri 3D (Saat ini: ${bgMode})`,
        keywords: "3d wireframe sphere terrain torus bentuk mode",
        icon: Layers,
        action: () => {
          const order = ["terrain", "sphere", "torus"];
          const nextMode = order[(order.indexOf(bgMode) + 1) % order.length];
          window.dispatchEvent(
            new CustomEvent("portfolio:bg-mode", { detail: { mode: nextMode } })
          );
          setIsOpen(false);
        },
      },
      {
        id: "act-motion",
        group: "Aksi Cepat",
        label: bgPaused ? "Jalankan Animasi Latar 3D" : "Jeda Animasi Latar 3D",
        keywords: "3d wireframe animasi pause play",
        icon: bgPaused ? Play : Pause,
        action: () => {
          const next = !bgPaused;
          window.dispatchEvent(
            new CustomEvent("portfolio:bg-motion", { detail: { paused: next } })
          );
          setIsOpen(false);
        },
      },
      {
        id: "act-email",
        group: "Aksi Cepat",
        label: copiedEmail ? "Email Tersalin" : `Salin Email (${personalInfo.contact.email})`,
        keywords: "copy mail email kontak",
        icon: copiedEmail ? Check : Copy,
        action: copyEmail,
      },
      ...(githubSocial
        ? [
            {
              id: "act-github",
              group: "Aksi Cepat",
              label: `Buka GitHub (${githubSocial.username})`,
              keywords: "github repo kode",
              icon: Github,
              external: true,
              action: () => {
                window.open(githubSocial.url, "_blank", "noopener,noreferrer");
                setIsOpen(false);
              },
            },
          ]
        : []),
      ...(linkedinSocial
        ? [
            {
              id: "act-linkedin",
              group: "Aksi Cepat",
              label: `Buka LinkedIn (${linkedinSocial.username})`,
              keywords: "linkedin profil karir",
              icon: Linkedin,
              external: true,
              action: () => {
                window.open(linkedinSocial.url, "_blank", "noopener,noreferrer");
                setIsOpen(false);
              },
            },
          ]
        : []),
    ];

    const projectItems = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Proyek",
      label: project.title,
      meta: `${project.category} · ${project.year}`,
      keywords: `${project.description} ${project.category} ${project.year} ${project.tags.join(" ")}`,
      icon: FolderCode,
      action: () => {
        setIsOpen(false);
        router.push(`/proyek/${project.id}`);
      },
    }));

    const noteItems = technicalNotes.map((note) => ({
      id: `note-${note.slug}`,
      group: "Catatan Teknis",
      label: note.title,
      meta: note.category,
      keywords: `${note.summary} ${note.category}`,
      icon: BookOpen,
      action: () => {
        setIsOpen(false);
        router.push(`/tulisan/${note.slug}`);
      },
    }));

    return [...navActions, ...quickActions, ...noteItems, ...projectItems];
  }, [resolvedTheme, bgPaused, bgMode, copiedEmail, router]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 14);
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.querySelector('[data-active="true"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      return;
    }
    if (filteredItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filteredItems[activeIndex]?.action();
    }
  };

  if (!isOpen) return null;

  const groupedOrder = ["Navigasi", "Aksi Cepat", "Catatan Teknis", "Proyek"];

  return (
    <div
      className="fixed inset-0 z-[80] bg-background/85 flex items-start justify-center pt-12 sm:pt-24 px-4 pb-6"
      onClick={() => setIsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          trapFocusKeyDown(e, e.currentTarget);
          handleKeyDown(e);
        }}
        className="w-full max-w-lg rounded-2xl border border-foreground/[0.12] bg-card shadow-2xl overflow-hidden flex flex-col max-h-[80dvh] sm:max-h-[75dvh]"
      >
        <div className="flex items-center gap-3 px-4 py-1 border-b border-foreground/[0.08] bg-foreground/[0.02] focus-within:border-foreground/30 focus-within:bg-foreground/[0.04] transition-colors">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
          <label htmlFor="cmd-palette-input" className="sr-only">
            Cari halaman, proyek, atau aksi cepat
          </label>
          <input
            ref={inputRef}
            id="cmd-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik perintah, section, atau nama proyek..."
            className="cmd-search-input w-full h-11 bg-transparent text-base sm:text-sm text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup Command Palette"
            className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-xl inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div ref={listRef} className="overflow-y-auto overscroll-contain p-2 flex-1">
          {filteredItems.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <p className="text-sm font-medium text-foreground mb-1">
                Tidak ada hasil untuk &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="text-xs text-muted-foreground">
                Coba ketik nama proyek (PhishDeep, SIKERJA, Splitz), teknologi, atau &ldquo;tema&rdquo;.
              </p>
            </div>
          ) : (
            groupedOrder.map((groupName) => {
              const itemsInGroup = filteredItems
                .map((item, globalIdx) => ({ ...item, globalIdx }))
                .filter((item) => item.group === groupName);

              if (itemsInGroup.length === 0) return null;

              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <p className="px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
                    {groupName}
                  </p>
                  <div className="space-y-0.5">
                    {itemsInGroup.map((item) => {
                      const Icon = item.icon;
                      const isActive = item.globalIdx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-active={isActive}
                          onMouseEnter={() => setActiveIndex(item.globalIdx)}
                          onClick={item.action}
                          className={`w-full min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-xl flex items-center justify-between gap-3 text-left text-xs sm:text-sm transition-colors ${
                            isActive
                              ? "bg-foreground/[0.08] text-foreground font-medium"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon className="w-4 h-4 shrink-0 opacity-75" aria-hidden="true" />
                            <span className="truncate">{item.label}</span>
                          </span>
                          <span className="flex items-center gap-1.5 shrink-0">
                            {item.meta && (
                              <span className="text-[11px] tabular-nums text-muted-foreground hidden sm:inline">
                                {item.meta}
                              </span>
                            )}
                            {item.external && (
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-foreground/[0.08] flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="sm:hidden">Ketuk item untuk membuka</span>
          <span className="hidden sm:inline">Gunakan panah atas/bawah dan Enter</span>
          <span className="hidden sm:inline">Esc untuk tutup</span>
        </div>
      </div>
    </div>
  );
}
