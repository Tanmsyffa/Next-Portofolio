import React, { useState, useRef } from "react";
import { Github, ExternalLink, Lock, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects, projectCategories } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";

const ITEMS_PER_PAGE = 6;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const sectionRef = useRef(null);

  const getCategoryCount = (cat) => {
    if (cat === "Semua") return projects.length;
    return projects.filter((p) => p.category.toLowerCase() === cat.toLowerCase()).length;
  };

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredProjects.length);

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

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    scrollToSectionTop();
  };

  return (
    <section
      id="proyek"
      ref={sectionRef}
      className="py-12 sm:py-20 lg:py-24 border-t border-border"
    >
      <motion.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {/* Header & Filter Tabs */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 sm:mb-8"
        >
          <div>
            <p className="text-xs font-mono text-accent mb-2">
              02 / Proyek Pilihan
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Koleksi aplikasi &amp; sistem
            </h2>
          </div>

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
                  className={`min-h-[44px] px-3.5 rounded-md text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                    isSelected
                      ? "bg-foreground text-background border-foreground font-semibold"
                      : "bg-card/60 text-muted-foreground border-border hover:text-foreground hover:border-foreground/30 active:scale-[0.98]"
                  }`}
                >
                  {cat}
                  <span className="font-mono opacity-75 ml-1.5">{getCategoryCount(cat)}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Count Summary */}
        <div className="flex items-center justify-between text-xs text-muted-foreground font-mono mb-5">
          <span>
            Menampilkan {filteredProjects.length > 0 ? startIndex + 1 : 0}-{endIndex} dari{" "}
            {filteredProjects.length} proyek
          </span>
          {totalPages > 1 && (
            <span>
              Halaman {currentPage}/{totalPages}
            </span>
          )}
        </div>

        {/* Projects Spatial Grid */}
        {paginatedProjects.length === 0 ? (
          <div className="border border-border bg-card/70 p-8 text-center">
            <p className="text-sm font-semibold text-foreground mb-1">
              Belum ada proyek pada kategori {activeCategory}.
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Pilih kategori lain atau tampilkan semua proyek yang tersedia.
            </p>
            <button
              type="button"
              onClick={() => handleCategoryChange("Semua")}
              className="min-h-[44px] px-4 rounded-md bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Tampilkan Semua Proyek
            </button>
          </div>
        ) : (
          <div
            key={`${activeCategory}-${currentPage}`}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
          >
            {paginatedProjects.map((project, idx) => {
              const globalIndex = String(startIndex + idx + 1).padStart(2, "0");
              return (
                <article
                  key={project.id}
                  onMouseMove={handleSpatialPointerMove}
                  className={`spatial-panel rounded-lg border p-5 sm:p-6 flex flex-col justify-between hover:border-foreground/35 active:border-foreground/40 group ${
                    project.featured
                      ? "border-border border-t-2 border-t-accent/80"
                      : "border-border"
                  }`}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] text-accent">{globalIndex}</span>
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-secondary/90 border border-border text-foreground font-medium">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="font-mono text-[11px] text-accent font-medium">
                            Pilihan
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] shrink-0">{project.year}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>

                  <div className="relative z-10">
                    <div className="flex flex-wrap gap-1.5 mb-4 pt-3.5 border-t border-border/80">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono text-muted-foreground bg-secondary/70 px-2 py-0.5 rounded-sm border border-border/80"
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
                          className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-md bg-foreground text-background text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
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
                          className={`min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-md text-xs font-semibold transition-colors active:scale-[0.98] ${
                            project.link
                              ? "border border-border text-foreground hover:bg-secondary"
                              : "bg-secondary text-foreground border border-border hover:bg-foreground hover:text-background"
                          }`}
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{project.link ? "GitHub" : "Lihat di GitHub"}</span>
                        </a>
                      )}

                      {!project.link && !project.github && (
                        <span className="min-h-[38px] inline-flex items-center gap-1.5 px-3 rounded-md bg-secondary/70 border border-border text-[11px] font-mono text-muted-foreground">
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{project.isPrivate ? "Proyek Internal" : "Repositori Privat"}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman proyek"
            className="flex items-center justify-between sm:justify-center gap-2 sm:gap-3 mt-8 pt-6 border-t border-border"
          >
            <button
              type="button"
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              aria-label="Halaman sebelumnya"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 rounded-md text-xs font-medium border border-border bg-card/80 text-foreground hover:bg-secondary active:scale-[0.98] transition-all disabled:opacity-35"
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
                  className={`min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-md text-xs font-mono font-semibold transition-colors ${
                    currentPage === page
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-secondary border border-border bg-card/60"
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
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 rounded-md text-xs font-medium border border-border bg-card/80 text-foreground hover:bg-secondary active:scale-[0.98] transition-all disabled:opacity-35"
            >
              <span className="hidden sm:inline">Selanjutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </motion.div>
    </section>
  );
}
