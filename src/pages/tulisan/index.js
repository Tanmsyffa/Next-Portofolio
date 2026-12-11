import React, { useState, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { m } from "framer-motion";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { personalInfo, projects } from "../../data/portfolioData";
import { technicalNotes, noteCategories } from "../../data/notesData";
import { handleSpatialPointerMove } from "../../lib/animations";
import { usePortfolioStyle } from "../../lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "../../components/StyleMotionText";

const NOTES_PER_PAGE = 6;

export default function NotesIndexPage() {
  const activeStyle = usePortfolioStyle();
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const topRef = useRef(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (note) => {
    if (!normalizedQuery) return true;
    return (
      note.title.toLowerCase().includes(normalizedQuery) ||
      note.summary.toLowerCase().includes(normalizedQuery) ||
      note.category.toLowerCase().includes(normalizedQuery) ||
      note.date.includes(normalizedQuery)
    );
  };

  const getCategoryCount = (cat) =>
    technicalNotes.filter((n) => {
      const catMatch = cat === "Semua" || n.category === cat;
      return catMatch && matchesSearch(n);
    }).length;

  const filteredNotes = technicalNotes.filter((n) => {
    const catMatch = activeCategory === "Semua" || n.category === activeCategory;
    return catMatch && matchesSearch(n);
  });

  const totalPages = Math.ceil(filteredNotes.length / NOTES_PER_PAGE);
  const startIndex = (currentPage - 1) * NOTES_PER_PAGE;
  const paginatedNotes = filteredNotes.slice(startIndex, startIndex + NOTES_PER_PAGE);
  const endIndex = Math.min(startIndex + NOTES_PER_PAGE, filteredNotes.length);

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    if (topRef.current && typeof window !== "undefined") {
      if (window.__lenis) {
        window.__lenis.scrollTo(topRef.current, { offset: -80, duration: 0.7, force: true });
      } else {
        topRef.current.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }
  };

  const resetFilters = () => {
    setActiveCategory("Semua");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const pageTitle = `Catatan & Tulisan - ${personalInfo.name}`;
  const pageDescription =
    "Catatan arsitektur, keputusan teknis dari proyek web dan Android, serta beberapa tulisan personal.";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={`${personalInfo.siteUrl}/tulisan`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${personalInfo.siteUrl}/tulisan`} />
        <meta property="og:image" content={`${personalInfo.siteUrl}/images/og/tulisan.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={`${personalInfo.siteUrl}/images/og/tulisan.jpg`} />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <Header />

        <main
          id="konten-utama"
          tabIndex={-1}
          ref={topRef}
          className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-24 focus:outline-none"
        >
          <div className="mb-8">
            <Link
              href="/"
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
                  Catatan &amp; Tulisan
                </p>
                {activeStyle === "cinematic" ? (
                  <CinematicRevealText
                    key="cinematic-notes-h1"
                    as="h1"
                    immediate
                    text="Arsitektur, studi kasus & catatan"
                    className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground mb-2"
                  />
                ) : activeStyle === "kinetic" ? (
                  <KineticMaskHeading
                    key="kinetic-notes-h1"
                    as="h1"
                    text="Arsitektur, studi kasus & catatan"
                    className="text-2xl sm:text-4xl tracking-tight text-foreground mb-2"
                  />
                ) : (
                  <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground mb-2">
                    Arsitektur, studi kasus &amp; catatan
                  </h1>
                )}
                <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
                  Dokumentasi ringkas mengenai keputusan teknis dan alur sistem dari {projects.length} proyek, ditambah beberapa catatan personal.
                </p>
              </div>

              <div className="relative w-full lg:w-64 shrink-0">
                <label htmlFor="notes-search" className="sr-only">
                  Cari catatan teknis berdasarkan judul atau topik
                </label>
                <Search
                  className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="notes-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Cari catatan atau topik..."
                  className="w-full min-h-[44px] sm:min-h-[38px] pl-10 pr-12 sm:pr-10 rounded-xl border border-foreground/45 dark:border-foreground/40 bg-card/60 text-base sm:text-sm text-foreground placeholder:text-muted-foreground hover:border-foreground/65 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    aria-label="Hapus pencarian catatan"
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
                aria-label="Filter kategori catatan teknis"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
              >
                {noteCategories.map((cat) => {
                  const isSelected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setActiveCategory(cat);
                        setCurrentPage(1);
                      }}
                      className={`min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap border transition-all shrink-0 ${
                        isSelected
                          ? "bg-foreground text-background border-foreground"
                          : "bg-card/55 text-muted-foreground border-foreground/[0.08] hover:text-foreground hover:border-foreground/20 active:scale-[0.98]"
                      }`}
                    >
                      {cat}
                      <span className="tabular-nums opacity-70 ml-1.5">
                        {getCategoryCount(cat)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-muted-foreground tabular-nums shrink-0">
                Menampilkan {filteredNotes.length > 0 ? startIndex + 1 : 0}-{endIndex} dari{" "}
                {filteredNotes.length} catatan
              </span>
            </div>
          </div>

          {paginatedNotes.length === 0 ? (
            <div className="spatial-panel rounded-2xl p-8 text-center">
              <p className="text-sm font-medium text-foreground mb-1">
                Tidak ada catatan yang cocok dengan &ldquo;{searchQuery.trim()}&rdquo;.
              </p>
              <p className="text-xs text-muted-foreground mb-5">
                Coba kata kunci lain seperti Whisper, Flutter, Laravel, atau tampilkan semua catatan.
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
            <div className="space-y-4">
              {paginatedNotes.map((note, idx) => (
                <m.div
                  key={`${note.slug}-${activeStyle}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                <Link
                  href={`/tulisan/${note.slug}`}
                  onMouseMove={handleSpatialPointerMove}
                  className="spatial-panel rounded-2xl p-5 sm:p-7 block group"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums font-medium">
                          {String(startIndex + idx + 1).padStart(2, "0")}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-foreground/[0.06] text-foreground font-medium">
                          {note.category}
                        </span>
                      </div>
                      <span className="tabular-nums">
                        {note.date} · {note.readTime}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-base sm:text-xl font-semibold tracking-tight text-foreground mb-2 leading-snug">
                          {note.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {note.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0 mt-1 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
                </m.div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman catatan teknis"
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
        </main>

        <Footer />
      </div>
    </>
  );
}
