import React, { useState } from "react";
import { Github, ExternalLink, Lock, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, projectCategories } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer } from "@/lib/animations";

const ITEMS_PER_PAGE = 6;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);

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

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <section id="proyek" className="py-16 sm:py-24 border-t border-border">
      <motion.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {/* Header & Filter Bar */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Proyek Pilihan
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Koleksi aplikasi &amp; sistem
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-secondary border border-border self-start sm:self-auto">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-background text-foreground shadow-sm font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}{" "}
                <span className="font-mono text-[10px] opacity-70">
                  ({getCategoryCount(cat)})
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Count Summary */}
        <div className="flex items-center justify-between text-xs text-muted-foreground font-mono mb-5">
          <span>
            Menampilkan {filteredProjects.length > 0 ? startIndex + 1 : 0}–{endIndex} dari{" "}
            {filteredProjects.length} proyek
          </span>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {paginatedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.25 }}
                className="rounded-xl border border-border bg-card p-5 sm:p-6 flex flex-col justify-between hover:border-foreground/30 transition-all duration-300 group"
              >
                <div>
                  {/* Top Metadata */}
                  <div className="flex items-center justify-between gap-2 mb-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-secondary border border-border text-foreground font-medium">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-foreground/10 text-foreground font-medium">
                          Pilihan
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px]">{project.year}</span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4 pt-4 border-t border-border">
                    {project.tags.map((tag, tIndex) => (
                      <span
                        key={tIndex}
                        className="text-[11px] font-mono text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          project.link
                            ? "border border-border text-foreground hover:bg-secondary"
                            : "bg-secondary text-foreground border border-border hover:bg-foreground hover:text-background"
                        }`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{project.link ? "GitHub" : "Lihat di GitHub"}</span>
                      </a>
                    )}

                    {!project.link && !project.github && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary/70 border border-border text-[11px] font-mono text-muted-foreground">
                        <Lock className="w-3.5 h-3.5" />
                        <span>{project.isPrivate ? "Proyek Internal" : "Repositori Privat"}</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <motion.div
            variants={fadeUpVariant}
            className="flex items-center justify-center gap-3 mt-8 pt-6 border-t border-border"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-border bg-card text-foreground hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${
                    currentPage === page
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-secondary border border-border"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-border bg-card text-foreground hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span>Selanjutnya</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
