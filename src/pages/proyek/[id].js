import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import { navigateToSection, setPendingSectionScroll } from "../../lib/sectionNav";
import { copyToClipboard } from "../../lib/clipboard";
import { usePortfolioStyle } from "../../lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "../../components/StyleMotionText";
import ScrollMediaFrame from "../../components/ScrollMediaFrame";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Lock,
  Copy,
  Check,
  BookOpen,
} from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProjectArchitecture from "../../components/ProjectArchitecture";
import LiveProjectPreview from "../../components/LiveProjectPreview";
import GitHubRepoMeta from "../../components/GitHubRepoMeta";
import { personalInfo, projects } from "../../data/portfolioData";
import { technicalNotes } from "../../data/notesData";
import { handleSpatialPointerMove } from "../../lib/animations";

export async function getStaticPaths() {
  return {
    paths: projects.map((project) => ({ params: { id: project.id } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const index = projects.findIndex((p) => p.id === params.id);
  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;
  const relatedNote =
    technicalNotes.find((note) => note.relatedProjectId === project.id) || null;

  return {
    props: {
      project,
      relatedNote: relatedNote
        ? { slug: relatedNote.slug, title: relatedNote.title }
        : null,
      prevProject: prevProject
        ? { id: prevProject.id, title: prevProject.title, category: prevProject.category }
        : null,
      nextProject: nextProject
        ? { id: nextProject.id, title: nextProject.title, category: nextProject.category }
        : null,
    },
  };
}

export default function ProjectDetailPage({
  project,
  relatedNote,
  prevProject,
  nextProject,
}) {
  const [copiedLink, setCopiedLink] = useState(false);
  const router = useRouter();
  const activeStyle = usePortfolioStyle();

  const pageUrl = `${personalInfo.siteUrl}/proyek/${project.id}`;
  const pageTitle = `${project.title} - ${personalInfo.name}`;
  const ogImageUrl = `${personalInfo.siteUrl}/images/og/proyek-${project.id}.jpg`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: personalInfo.siteUrl },
      { "@type": "ListItem", position: 2, name: "Proyek", item: `${personalInfo.siteUrl}/` },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: project.category === "Android" ? "MobileApplication" : "WebApplication",
    url: project.link || pageUrl,
    author: {
      "@type": "Person",
      name: personalInfo.name,
      url: personalInfo.siteUrl,
    },
    keywords: project.tags.join(", "),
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
        <meta name="description" content={project.description} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={project.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={project.description} />
        <meta name="twitter:image" content={ogImageUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
        />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <Header />

        <main
          id="konten-utama"
          tabIndex={-1}
          className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-24 focus:outline-none"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection(router, "proyek");
              }}
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Daftar Proyek</span>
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
                  <span>Salin Tautan Proyek</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copiedLink ? "Tautan halaman proyek berhasil disalin." : ""}
            </span>
          </div>

          <article
            onMouseMove={handleSpatialPointerMove}
            className="spatial-panel rounded-2xl p-6 sm:p-9 mb-8"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-4">
                <span className="px-2.5 py-0.5 rounded-lg bg-foreground/[0.06] text-foreground font-medium">
                  {project.category}
                </span>
                <span className="tabular-nums">{project.year}</span>
                {project.featured && (
                  <span className="font-medium text-foreground/75">Proyek Pilihan</span>
                )}
              </div>

              {activeStyle === "cinematic" ? (
                <CinematicRevealText
                  key={`cinematic-proj-${project.id}`}
                  as="h1"
                  immediate
                  text={project.title}
                  className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground leading-tight mb-3"
                />
              ) : activeStyle === "kinetic" ? (
                <KineticMaskHeading
                  key={`kinetic-proj-${project.id}`}
                  as="h1"
                  text={project.title}
                  className="text-2xl sm:text-4xl tracking-tight text-foreground leading-tight mb-3"
                />
              ) : (
                <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground leading-tight mb-3">
                  {project.title}
                </h1>
              )}

              {project.role && (
                <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-5">
                  Peran: {project.role}
                </p>
              )}

              {project.github && <GitHubRepoMeta githubUrl={project.github} />}

              {project.screenshots && project.screenshots.length > 0 && (
                <div className="grid grid-cols-1 gap-4 mb-7">
                  {project.screenshots.map((shot, idx) => (
                    <ScrollMediaFrame
                      key={shot}
                      activeStyle={activeStyle}
                      intensity={0.95}
                      className="relative w-full aspect-[16/10] rounded-xl border border-foreground/[0.08] bg-secondary"
                    >
                      <Image
                        src={shot}
                        alt={`Tangkapan layar ${project.title} ${idx + 1}`}
                        fill
                        className="object-cover"
                        priority={idx === 0}
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                    </ScrollMediaFrame>
                  ))}
                </div>
              )}

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-7">
                {project.description}
              </p>

              {project.architecture && project.architecture.length > 0 && (
                <ProjectArchitecture nodes={project.architecture} />
              )}

              {project.link && project.id !== "personal-portfolio" && (
                <LiveProjectPreview
                  url={project.link}
                  title={project.title}
                  allowEmbed={project.allowEmbed !== false}
                />
              )}

              {project.highlights && project.highlights.length > 0 && (
                <div className="mb-7 pt-6 border-t border-foreground/[0.07]">
                  <h2 className="text-sm font-semibold text-foreground tracking-tight mb-3">
                    Poin Implementasi
                  </h2>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-foreground/45 mt-2 shrink-0"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mb-7 pt-6 border-t border-foreground/[0.07]">
                <h2 className="text-sm font-semibold text-foreground tracking-tight mb-3">
                  Teknologi Digunakan
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/?tech=${encodeURIComponent(tag)}`}
                      onClick={() => setPendingSectionScroll("proyek")}
                      className="min-h-[44px] sm:min-h-[36px] inline-flex items-center px-3 rounded-lg border border-foreground/[0.08] bg-foreground/[0.04] text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-6 border-t border-foreground/[0.07]">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all"
                  >
                    <span>Buka Live Demo</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-xl border border-foreground/[0.1] bg-card/60 text-foreground text-sm font-medium hover:bg-foreground/[0.06] active:scale-[0.98] transition-all"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>Lihat Kode di GitHub</span>
                  </a>
                )}

                {relatedNote && (
                  <Link
                    href={`/tulisan/${relatedNote.slug}`}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-xl border border-foreground/[0.1] bg-card/60 text-foreground text-sm font-medium hover:bg-foreground/[0.06] active:scale-[0.98] transition-all"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Baca Catatan Teknis</span>
                  </Link>
                )}

                {!project.link && !project.github && (
                  <span className="min-h-[42px] inline-flex items-center gap-2 px-4 rounded-xl bg-foreground/[0.04] border border-foreground/[0.08] text-xs font-medium text-muted-foreground">
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {project.isPrivate
                        ? "Proyek internal instansi (tautan publik tidak tersedia)"
                        : "Repositori privat"}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </article>

          <nav
            aria-label="Navigasi antar proyek"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          >
            {prevProject ? (
              <Link
                href={`/proyek/${prevProject.id}`}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel rounded-2xl p-4 sm:p-5 flex flex-col gap-1 group"
              >
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5 relative z-10">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Proyek Sebelumnya</span>
                </span>
                <span className="text-sm font-semibold text-foreground tracking-tight truncate relative z-10">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/proyek/${nextProject.id}`}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel rounded-2xl p-4 sm:p-5 flex flex-col sm:items-end gap-1 group"
              >
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5 relative z-10">
                  <span>Proyek Selanjutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground tracking-tight truncate relative z-10">
                  {nextProject.title}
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
