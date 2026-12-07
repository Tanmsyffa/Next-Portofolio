import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, Check } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { personalInfo, projects } from "../../data/portfolioData";
import { technicalNotes } from "../../data/notesData";
import { handleSpatialPointerMove } from "../../lib/animations";
import { copyToClipboard } from "../../lib/clipboard";
import { usePortfolioStyle } from "../../lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "../../components/StyleMotionText";

export async function getStaticPaths() {
  return {
    paths: technicalNotes.map((note) => ({ params: { slug: note.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const index = technicalNotes.findIndex((n) => n.slug === params.slug);
  const note = technicalNotes[index];
  const relatedProject = note.relatedProjectId
    ? projects.find((p) => p.id === note.relatedProjectId) || null
    : null;
  const prevNote = index > 0 ? technicalNotes[index - 1] : null;
  const nextNote = index < technicalNotes.length - 1 ? technicalNotes[index + 1] : null;

  return {
    props: {
      note,
      relatedProject: relatedProject
        ? { id: relatedProject.id, title: relatedProject.title, category: relatedProject.category }
        : null,
      prevNote: prevNote ? { slug: prevNote.slug, title: prevNote.title } : null,
      nextNote: nextNote ? { slug: nextNote.slug, title: nextNote.title } : null,
    },
  };
}

export default function TechnicalNotePage({ note, relatedProject, prevNote, nextNote }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const activeStyle = usePortfolioStyle();

  const isEssay = note.format === "essay";
  const pageUrl = `${personalInfo.siteUrl}/tulisan/${note.slug}`;
  const pageTitle = `${note.title} - ${personalInfo.name}`;
  const ogImageUrl = note.ogImage
    ? `${personalInfo.siteUrl}${note.ogImage}`
    : `${personalInfo.siteUrl}/images/og/tulisan-${note.slug}.jpg`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: personalInfo.siteUrl },
      { "@type": "ListItem", position: 2, name: "Catatan & Tulisan", item: `${personalInfo.siteUrl}/tulisan` },
      { "@type": "ListItem", position: 3, name: note.title, item: pageUrl },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": isEssay ? "BlogPosting" : "TechArticle",
    headline: note.title,
    description: note.summary,
    url: pageUrl,
    image: ogImageUrl,
    inLanguage: "id-ID",
    author: {
      "@type": "Person",
      name: personalInfo.name,
      url: personalInfo.siteUrl,
    },
  };

  const handleCopyLink = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : pageUrl;
    await copyToClipboard(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={note.summary} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={note.summary} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={note.summary} />
        <meta name="twitter:image" content={ogImageUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <Header />

        <main
          id="konten-utama"
          tabIndex={-1}
          className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-24 focus:outline-none"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <Link
              href="/tulisan"
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Semua Catatan</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-700 dark:text-emerald-400">Tautan Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin Tautan</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copiedLink ? "Tautan catatan berhasil disalin." : ""}
            </span>
          </div>

          <article
            className={`spatial-panel rounded-2xl mb-8 ${
              isEssay ? "px-6 py-8 sm:px-12 sm:py-14" : "p-6 sm:p-9"
            }`}
          >
            <div className={`relative z-10 ${isEssay ? "max-w-[640px] mx-auto" : ""}`}>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-4">
                <span className="px-2.5 py-0.5 rounded-lg bg-foreground/[0.06] text-foreground font-medium">
                  {note.category}
                </span>
                <span className="tabular-nums">{note.date}</span>
                <span>·</span>
                <span>{note.readTime}</span>
              </div>

              {!isEssay && activeStyle === "cinematic" ? (
                <CinematicRevealText
                  key={`cinematic-note-${note.slug}`}
                  as="h1"
                  immediate
                  text={note.title}
                  className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-snug mb-4"
                />
              ) : !isEssay && activeStyle === "kinetic" ? (
                <KineticMaskHeading
                  key={`kinetic-note-${note.slug}`}
                  as="h1"
                  text={note.title}
                  className="text-2xl sm:text-3xl tracking-tight text-foreground leading-snug mb-4"
                />
              ) : (
                <h1
                  className={
                    isEssay
                      ? "text-3xl sm:text-[2.5rem] font-medium tracking-tight text-foreground leading-[1.18] mb-4"
                      : "text-2xl sm:text-3xl font-semibold tracking-tight text-foreground leading-snug mb-4"
                  }
                  style={
                    isEssay
                      ? { fontFamily: "var(--font-newsreader), Georgia, serif" }
                      : undefined
                  }
                >
                  {note.title}
                </h1>
              )}

              <p
                className={
                  isEssay
                    ? "text-base sm:text-lg italic text-muted-foreground leading-relaxed pb-7 mb-8 border-b border-foreground/[0.08]"
                    : "text-sm sm:text-base text-muted-foreground leading-relaxed pb-6 mb-7 border-b border-foreground/[0.07]"
                }
                style={
                  isEssay
                    ? { fontFamily: "var(--font-newsreader), Georgia, serif" }
                    : undefined
                }
              >
                {note.summary}
              </p>

              <div className={isEssay ? "space-y-2" : "space-y-7"}>
                {note.sections.map((section, sectionIdx) => (
                  <section key={section.heading || `section-${sectionIdx}`}>
                    {isEssay && sectionIdx > 0 && (
                      <div
                        aria-hidden="true"
                        className="py-6 text-center tracking-[0.55em] text-muted-foreground/60 text-sm select-none"
                      >
                        ···
                      </div>
                    )}

                    {section.heading && (
                      <h2 className="text-base sm:text-lg font-semibold tracking-tight text-foreground mb-2.5">
                        {section.heading}
                      </h2>
                    )}

                    <div
                      className={
                        isEssay
                          ? "space-y-5 text-[17px] sm:text-[19px] text-foreground/90 leading-[1.85]"
                          : "space-y-3 text-sm sm:text-[15px] text-muted-foreground leading-relaxed"
                      }
                      style={
                        isEssay
                          ? { fontFamily: "var(--font-newsreader), Georgia, serif" }
                          : undefined
                      }
                    >
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    {section.quote && (
                      <blockquote
                        className="my-7 pl-5 border-l-2 border-foreground/30 italic text-lg sm:text-xl text-foreground/85 leading-relaxed"
                        style={
                          isEssay
                            ? { fontFamily: "var(--font-newsreader), Georgia, serif" }
                            : undefined
                        }
                      >
                        {section.quote}
                      </blockquote>
                    )}
                  </section>
                ))}
              </div>

              {note.dedication && (
                <footer
                  className="mt-10 pt-6 border-t border-foreground/[0.08] text-sm sm:text-[15px] italic text-muted-foreground"
                  style={
                    isEssay
                      ? { fontFamily: "var(--font-newsreader), Georgia, serif" }
                      : undefined
                  }
                >
                  <span>{note.dedication.prefix} </span>
                  {note.dedication.url ? (
                    <a
                      href={note.dedication.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors"
                    >
                      {note.dedication.handle}
                    </a>
                  ) : (
                    <span className="text-foreground">{note.dedication.handle}</span>
                  )}
                  <span>.</span>
                </footer>
              )}

              {relatedProject && (
                <div className="mt-8 pt-6 border-t border-foreground/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Proyek terkait</p>
                    <p className="text-sm font-semibold text-foreground">
                      {relatedProject.title}
                    </p>
                  </div>
                  <Link
                    href={`/proyek/${relatedProject.id}`}
                    className="min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity shrink-0"
                  >
                    <span>Lihat Studi Kasus Proyek</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </article>

          <nav aria-label="Navigasi antar catatan" className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {prevNote ? (
              <Link
                href={`/tulisan/${prevNote.slug}`}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel rounded-2xl p-4 sm:p-5 flex flex-col gap-1 group"
              >
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5 relative z-10">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Catatan Sebelumnya</span>
                </span>
                <span className="text-sm font-semibold text-foreground tracking-tight line-clamp-1 relative z-10">
                  {prevNote.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextNote && (
              <Link
                href={`/tulisan/${nextNote.slug}`}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel rounded-2xl p-4 sm:p-5 flex flex-col sm:items-end gap-1 group"
              >
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5 relative z-10">
                  <span>Catatan Selanjutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground tracking-tight line-clamp-1 relative z-10">
                  {nextNote.title}
                </span>
              </Link>
            )}
          </nav>
        </main>

        <Footer />
      </div>
    </>
  );
}
