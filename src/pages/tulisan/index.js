import React from "react";
import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { personalInfo } from "../../data/portfolioData";
import { technicalNotes } from "../../data/notesData";
import { handleSpatialPointerMove } from "../../lib/animations";

export default function NotesIndexPage() {
  const pageTitle = `Catatan Teknis - ${personalInfo.name}`;
  const pageDescription =
    "Catatan arsitektur dan keputusan teknis dari proyek web, mobile Android, dan integrasi AI yang pernah saya bangun.";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={`${personalInfo.siteUrl}/tulisan`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={`${personalInfo.siteUrl}/tulisan`} />
        <meta property="og:image" content={personalInfo.ogImage} />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <Header />

        <main
          id="konten-utama"
          className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-24"
        >
          <div className="mb-8">
            <Link
              href="/"
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>

            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
              Catatan Teknis
            </p>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground mb-3">
              Arsitektur &amp; studi kasus singkat
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Dokumentasi ringkas mengenai keputusan teknis, alur sistem, dan optimasi yang diterapkan pada proyek web, mobile, dan AI.
            </p>
          </div>

          <div className="space-y-4">
            {technicalNotes.map((note, idx) => (
              <Link
                key={note.slug}
                href={`/tulisan/${note.slug}`}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel rounded-2xl p-5 sm:p-7 block group"
              >
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums font-medium">
                        {String(idx + 1).padStart(2, "0")}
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
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
