import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Github,
  ExternalLink,
  Lock,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  ArrowUpRight,
} from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { projects, projectCategories } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";
import { trapFocusKeyDown } from "@/lib/focusTrap";
import { usePortfolioStyle } from "@/lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "@/components/StyleMotionText";
import ScrollMediaFrame from "@/components/ScrollMediaFrame";

const ITEMS_PER_PAGE = 6;

function ProjectCardShell({ activeStyle, index, className, onMouseMove, children }) {
  const shouldReduceMotion = useReducedMotion();
  if (activeStyle === "kinetic") {
    return (
      <m.article
        onMouseMove={onMouseMove}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ zIndex: index + 1 }}
        className={className}
      >
        {children}
      </m.article>
    );
  }

  if (activeStyle === "cinematic") {
    return (
      <m.article
        onMouseMove={onMouseMove}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.18), ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </m.article>
    );
  }

  if (activeStyle === "nailong") {
    return (
      <m.article
        onMouseMove={onMouseMove}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.975 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.62,
          delay: shouldReduceMotion ? 0 : Math.min(index * 0.055, 0.22),
          ease: [0.18, 0.82, 0.24, 1],
        }}
        className={className}
      >
        {children}
      </m.article>
    );
  }

  return (
    <article onMouseMove={onMouseMove} className={className}>
      {children}
    </article>
  );
}

export default function Projects() {
  const activeStyle = usePortfolioStyle();
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closeModalButtonRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onExternalFilter = (e) => {
      const nextQuery = e.detail?.query || "";
      setActiveCategory("Semua");
      setSearchQuery(nextQuery);
      setCurrentPage(1);
    };
    window.addEventListener("portfolio:filter-project", onExternalFilter);
    return () => window.removeEventListener("portfolio:filter-project", onExternalFilter);
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    const techParam = router.query.tech;
    if (typeof techParam === "string" && techParam.trim()) {
      setActiveCategory("Semua");
      setSearchQuery(techParam.trim());
      setCurrentPage(1);
    }
  }, [router.isReady, router.query.tech]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (project) => {
    if (!normalizedQuery) return true;
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery) ||
      project.year.includes(normalizedQuery) ||
      project.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  };

  const getCategoryCount = (cat) => {
    return projects.filter((p) => {
      const catMatch =
        cat === "Semua" || p.category.toLowerCase() === cat.toLowerCase();
      return catMatch && matchesSearch(p);
    }).length;
  };

  const filteredProjects = projects.filter((p) => {
    const catMatch =
      activeCategory === "Semua" ||
      p.category.toLowerCase() === activeCategory.toLowerCase();
    return catMatch && matchesSearch(p);
  });

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length);

  useEffect(() => {
    if (!selectedProject) return;

    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    closeModalButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  const scrollToSectionTop = () => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 0.7, force: true });
    } else {
      el.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setActiveCategory("Semua");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    scrollToSectionTop();
  };

  const openDetailModal = (project, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  return (
    <section
      id="proyek"
      ref={sectionRef}
      className="kinetic-dark-band py-12 sm:py-20 lg:py-24 border-t border-foreground/[0.07]"
    >
      <m.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <m.div
          variants={fadeUpVariant}
          className="flex flex-col gap-5 mb-6 sm:mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
                Proyek Pilihan
              </p>
              {activeStyle === "cinematic" ? (
                <CinematicRevealText
                  key="cinematic-projects-h2"
                  as="h2"
                  text="Koleksi aplikasi & sistem"
                  className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground"
                />
              ) : activeStyle === "kinetic" ? (
                <KineticMaskHeading
                  key="kinetic-projects-h2"
                  as="h2"
                  text="Koleksi aplikasi & sistem"
                  className="text-2xl sm:text-4xl tracking-tight text-foreground"
                />
              ) : (
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                  Koleksi aplikasi &amp; sistem
                </h2>
              )}
            </div>

            <div className="relative w-full lg:w-72">
              <label htmlFor="project-search" className="sr-only">
                Cari proyek berdasarkan judul atau teknologi
              </label>
              <Search
                className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Cari proyek atau teknologi..."
                className="w-full min-h-[44px] sm:min-h-[38px] pl-10 pr-12 sm:pr-10 rounded-xl border border-foreground/45 dark:border-foreground/40 bg-card/60 text-base sm:text-sm text-foreground placeholder:text-muted-foreground hover:border-foreground/65 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label="Hapus kata pencarian"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground absolute right-0 sm:right-1 top-1/2 -translate-y-1/2"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter kategori proyek"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
            >
              {projectCategories.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(cat)}
                    className={`min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap border transition-all shrink-0 ${
                      isSelected
                        ? "bg-foreground text-background border-foreground"
                        : "bg-card/55 text-muted-foreground border-foreground/[0.08] hover:text-foreground hover:border-foreground/20 active:scale-[0.98]"
                    }`}
                  >
                    {cat}
                    <span className="tabular-nums opacity-70 ml-1.5">{getCategoryCount(cat)}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-x-3 gap-y-1.5 text-xs text-muted-foreground tabular-nums">
              <span>
                Menampilkan {filteredProjects.length > 0 ? startIndex + 1 : 0}-{endIndex} dari{" "}
                {filteredProjects.length} proyek
              </span>
              {totalPages > 1 && (
                <span>
                  Hal {currentPage}/{totalPages}
                </span>
              )}
              <Link
                href="/eksplorasi?tab=peta"
                className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1 font-medium text-foreground hover:opacity-75 transition-opacity"
              >
                <span>Peta Relasi</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </m.div>

        {paginatedProjects.length === 0 ? (
          <div className="spatial-panel rounded-2xl p-8 text-center">
            <p className="text-sm font-medium text-foreground mb-1">
              {normalizedQuery
                ? `Tidak ada proyek yang cocok dengan "${searchQuery.trim()}"${
                    activeCategory !== "Semua" ? ` di kategori ${activeCategory}` : ""
                  }.`
                : `Belum ada proyek pada kategori ${activeCategory}.`}
            </p>
            <p className="text-xs text-muted-foreground mb-5">
              Coba kata kunci teknologi lain seperti Next.js, Laravel, Flutter, atau reset filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Reset Pencarian &amp; Filter
            </button>
          </div>
        ) : (
          <div
            key={`${activeCategory}-${normalizedQuery}-${currentPage}`}
            className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
          >
            {paginatedProjects.map((project, idx) => {
              const globalIndex = String(startIndex + idx + 1).padStart(2, "0");

              if (activeStyle === "kinetic") {
                return (
                  <ProjectCardShell
                    key={`${project.id}-kinetic`}
                    activeStyle="kinetic"
                    index={idx}
                    onMouseMove={handleSpatialPointerMove}
                    className="spatial-panel kinetic-stack-card rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:min-h-[440px] group"
                  >
                    <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
                          <span className="tabular-nums font-medium">{globalIndex} · {project.category}</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-normal uppercase tracking-tight text-foreground leading-[1.1] mb-4">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {project.tags.slice(0, 5).map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#141414] text-[#f5efe6] dark:bg-[#f5efe6] dark:text-[#141414]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={(e) => openDetailModal(project, e.currentTarget)}
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 rounded-full bg-foreground text-background text-xs sm:text-sm font-medium transition-all active:scale-[0.98]"
                        >
                          <span>Lihat Detail</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-foreground/20 text-foreground text-xs font-medium hover:border-foreground/45 transition-colors"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-foreground/20 text-foreground text-xs font-medium hover:border-foreground/45 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-6 relative min-h-[220px] sm:min-h-[280px] lg:min-h-full bg-[#101013] overflow-hidden">
                      {project.screenshots && project.screenshots.length > 0 ? (
                        <ScrollMediaFrame
                          activeStyle={activeStyle}
                          intensity={1.15}
                          className="relative w-full h-full min-h-[220px] sm:min-h-[280px]"
                        >
                          <Image
                            src={project.screenshots[0]}
                            alt={`Tangkapan layar ${project.title}`}
                            fill
                            className="object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                            sizes="(max-width: 1024px) 100vw, 560px"
                          />
                        </ScrollMediaFrame>
                      ) : (
                        <div className="w-full h-full min-h-[220px] sm:min-h-[280px] p-7 sm:p-10 flex flex-col justify-between bg-[#121216] text-[#f5efe6]">
                          <div className="flex items-center justify-between text-xs text-[#b8afa4]">
                            <span className="uppercase tracking-widest">{project.category}</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>
                          <div>
                            <p className="text-4xl sm:text-5xl font-normal uppercase tracking-tight text-[#f5efe6]/90 tabular-nums mb-3">
                              {globalIndex}
                            </p>
                            <p className="text-sm sm:text-base font-medium text-[#f5efe6] mb-3">
                              {project.title}
                            </p>
                            <p className="text-xs text-[#b8afa4] leading-relaxed">
                              {project.tags.join(" · ")}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-[#b8afa4] pt-4 border-t border-white/10">
                            <span>{project.isPrivate ? "Proyek Internal" : "Repositori Kode"}</span>
                            <span className="w-2.5 h-2.5 rounded-full bg-[#cc2417]" aria-hidden="true" />
                          </div>
                        </div>
                      )}
                    </div>
                  </ProjectCardShell>
                );
              }

              return (
                <ProjectCardShell
                  key={`${project.id}-${activeStyle}`}
                  activeStyle={activeStyle}
                  index={idx}
                  onMouseMove={handleSpatialPointerMove}
                  className={`spatial-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between group ${
                    project.featured
                      ? "dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]"
                      : ""
                  }`}
                >
                  <div
                    className={`project-card-body relative z-10 ${
                      project.screenshots && project.screenshots.length > 0 ? "has-media" : ""
                    }`}
                  >
                    {project.screenshots && project.screenshots.length > 0 && (
                      <ScrollMediaFrame
                        activeStyle={activeStyle}
                        intensity={0.85}
                        className="project-card-media relative w-full aspect-[16/10] rounded-xl border border-foreground/[0.08] bg-secondary mb-4"
                      >
                        <Image
                          src={project.screenshots[0]}
                          alt={`Tangkapan layar ${project.title}`}
                          fill
                          className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 480px"
                        />
                      </ScrollMediaFrame>
                    )}

                    <div className="project-card-copy">
                      <div className="flex items-center justify-between gap-2 mb-3.5 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="tabular-nums font-medium text-muted-foreground">
                            {globalIndex}
                          </span>
                          <span className="text-[11px] px-2.5 py-0.5 rounded-lg bg-foreground/[0.06] text-foreground font-medium">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="text-[11px] font-medium text-foreground/75">
                              Pilihan
                            </span>
                          )}
                        </div>
                        <span className="tabular-nums shrink-0">{project.year}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground mb-2 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="flex flex-wrap gap-1.5 mb-4 pt-4 border-t border-foreground/[0.07]">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium text-muted-foreground bg-foreground/[0.04] px-2.5 py-0.5 rounded-lg border border-foreground/[0.07]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-xl text-xs font-medium transition-all active:scale-[0.98] ${
                            project.link
                              ? "border border-foreground/[0.1] text-foreground hover:bg-foreground/[0.06]"
                              : "bg-foreground/[0.07] text-foreground border border-foreground/[0.09] hover:bg-foreground hover:text-background"
                          }`}
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{project.link ? "GitHub" : "Lihat di GitHub"}</span>
                        </a>
                      )}

                      {!project.link && !project.github && (
                        <span className="min-h-[38px] inline-flex items-center gap-1.5 px-3 rounded-xl bg-foreground/[0.04] border border-foreground/[0.07] text-xs font-medium text-muted-foreground">
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{project.isPrivate ? "Proyek Internal" : "Repositori Privat"}</span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => openDetailModal(project, e.currentTarget)}
                        className="min-h-[44px] sm:min-h-[38px] ml-auto inline-flex items-center gap-1 px-3 rounded-xl text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] border border-transparent hover:border-foreground/[0.08] transition-all"
                      >
                        <span>Detail</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </ProjectCardShell>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman proyek"
            className="flex items-center justify-between sm:justify-center gap-2 sm:gap-3 mt-8 pt-6 border-t border-foreground/[0.07]"
          >
            <button
              type="button"
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              aria-label="Halaman sebelumnya"
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 rounded-xl text-xs font-medium border border-foreground/[0.08] bg-card/60 text-foreground hover:bg-foreground/[0.06] active:scale-[0.98] transition-all disabled:opacity-35"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  aria-label={`Halaman ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl text-xs font-medium tabular-nums transition-all ${
                    currentPage === page
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] border border-foreground/[0.08] bg-card/50"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              aria-label="Halaman selanjutnya"
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 rounded-xl text-xs font-medium border border-foreground/[0.08] bg-card/60 text-foreground hover:bg-foreground/[0.06] active:scale-[0.98] transition-all disabled:opacity-35"
            >
              <span className="hidden sm:inline">Selanjutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </m.div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] bg-background/85 flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => trapFocusKeyDown(e, e.currentTarget)}
            className="w-full sm:max-w-xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-t-2xl sm:rounded-2xl border border-foreground/[0.12] bg-card p-5 sm:p-7 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-foreground/[0.08]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-foreground/[0.06] text-foreground font-medium">
                    {selectedProject.category}
                  </span>
                  <span className="tabular-nums">{selectedProject.year}</span>
                  {selectedProject.featured && (
                    <span className="text-foreground/75 font-medium">Pilihan</span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-snug"
                >
                  {selectedProject.title}
                </h3>
                {selectedProject.role && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Peran: {selectedProject.role}
                  </p>
                )}
              </div>

              <button
                ref={closeModalButtonRef}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl inline-flex items-center justify-center border border-foreground/[0.08] text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] shrink-0 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
              <div className="grid grid-cols-1 gap-3 mb-5">
                {selectedProject.screenshots.map((shot, idx) => (
                  <div
                    key={shot}
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-foreground/[0.08] bg-secondary"
                  >
                    <Image
                      src={shot}
                      alt={`Tangkapan layar ${selectedProject.title} ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 560px"
                    />
                  </div>
                ))}
              </div>
            )}

            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              {selectedProject.description}
            </p>

            {selectedProject.highlights && selectedProject.highlights.length > 0 && (
              <div className="mb-5">
                <h4 className="text-xs font-medium text-foreground mb-2.5">
                  Poin Implementasi
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-foreground/50 mt-2 shrink-0"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-6">
              <h4 className="text-xs font-medium text-foreground mb-2.5">
                Teknologi Digunakan
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-muted-foreground bg-foreground/[0.04] px-2.5 py-1 rounded-lg border border-foreground/[0.08]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-foreground/[0.08]">
              <Link
                href={`/proyek/${selectedProject.id}`}
                onClick={() => setSelectedProject(null)}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] bg-foreground/[0.04] text-foreground text-xs font-medium hover:bg-foreground/[0.08] transition-colors"
              >
                <span>Buka Halaman Penuh</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <span>Buka Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] text-foreground text-xs font-medium hover:bg-foreground/[0.06] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lihat Kode di GitHub</span>
                </a>
              )}
              {!selectedProject.link && !selectedProject.github && (
                <span className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-foreground/[0.04] border border-foreground/[0.08] text-xs font-medium text-muted-foreground">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {selectedProject.isPrivate
                      ? "Proyek internal instansi (tautan publik tidak tersedia)"
                      : "Repositori privat"}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
