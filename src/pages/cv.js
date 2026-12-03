import React from "react";
import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, Printer, Download } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  personalInfo,
  education,
  experiences,
  projects,
  skillCategories,
  certifications,
} from "../data/portfolioData";

export default function CvPage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const githubSocial = personalInfo.socials.find((s) => s.id === "github");
  const linkedinSocial = personalInfo.socials.find((s) => s.id === "linkedin");

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <>
      <Head>
        <title>{`CV - ${personalInfo.name} (${personalInfo.role})`}</title>
        <meta
          name="description"
          content={`Curriculum Vitae ${personalInfo.name} - ${personalInfo.role}.`}
        />
        <link rel="canonical" href={`${personalInfo.siteUrl}/cv`} />
        <meta property="og:title" content={`CV - ${personalInfo.name} (${personalInfo.role})`} />
        <meta
          property="og:description"
          content={`Curriculum Vitae ${personalInfo.name} - ${personalInfo.role}.`}
        />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={`${personalInfo.siteUrl}/cv`} />
        <meta property="og:image" content={`${personalInfo.siteUrl}/images/og/cv.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`CV - ${personalInfo.name} (${personalInfo.role})`} />
        <meta
          name="twitter:description"
          content={`Curriculum Vitae ${personalInfo.name} - ${personalInfo.role}.`}
        />
        <meta name="twitter:image" content={`${personalInfo.siteUrl}/images/og/cv.jpg`} />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <div className="no-print">
          <Header />
        </div>

        <main
          id="konten-utama"
          className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-24 print:p-0 print:max-w-none"
        >
          {/* Screen-only Action Bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link
              href="/"
              className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Portofolio</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {personalInfo.resumeUrl && (
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-4 rounded-xl border border-foreground/[0.1] bg-card/60 text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unduh PDF</span>
                </a>
              )}
              <button
                type="button"
                onClick={handlePrint}
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cetak / Simpan PDF</span>
              </button>
            </div>
          </div>

          {/* ATS-Friendly A4 Resume Sheet */}
          <article className="cv-sheet spatial-panel rounded-2xl p-6 sm:p-10 print:p-0 print:border-0 print:rounded-none print:shadow-none">
            <div className="relative z-10 space-y-7 print:space-y-5">
              {/* Header */}
              <header className="pb-5 border-b border-foreground/[0.1] print:border-black/20">
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground print:text-black">
                  {personalInfo.name}
                </h1>
                <p className="text-sm sm:text-base font-medium text-muted-foreground mt-0.5 print:text-neutral-700">
                  {personalInfo.role}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground mt-3 print:text-neutral-700">
                  <span>{personalInfo.location}</span>
                  <span>{personalInfo.contact.email}</span>
                  <a
                    href={personalInfo.siteUrl}
                    className="underline-offset-2 hover:underline text-foreground print:text-black"
                  >
                    {personalInfo.siteUrl.replace(/^https?:\/\//, "")}
                  </a>
                  {githubSocial && (
                    <a
                      href={githubSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-2 hover:underline text-foreground print:text-black"
                    >
                      github.com/Tanmsyffa
                    </a>
                  )}
                  {linkedinSocial && (
                    <a
                      href={linkedinSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-2 hover:underline text-foreground print:text-black"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </header>

              {/* Ringkasan */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 print:text-neutral-600">
                  Ringkasan
                </h2>
                <p className="text-sm text-foreground/90 leading-relaxed print:text-black">
                  {personalInfo.bio} {personalInfo.subBio}
                </p>
              </section>

              {/* Pengalaman */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 print:text-neutral-600">
                  Pengalaman
                </h2>
                <div className="space-y-4">
                  {experiences.map((exp) => (
                    <div key={exp.title}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <h3 className="text-sm font-semibold text-foreground print:text-black">
                          {exp.title}{" "}
                          <span className="font-normal text-muted-foreground print:text-neutral-700">
                            · {exp.scope}
                          </span>
                        </h3>
                        <span className="text-xs tabular-nums text-muted-foreground print:text-neutral-600">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1 mb-1.5 print:text-neutral-700">
                        {exp.description}
                      </p>
                      <ul className="space-y-1 text-xs sm:text-sm text-foreground/90 list-disc pl-4 print:text-black">
                        {exp.highlights.map((item) => (
                          <li key={item} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Proyek Pilihan */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 print:text-neutral-600">
                  Proyek Pilihan
                </h2>
                <div className="space-y-3">
                  {featuredProjects.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <h3 className="text-sm font-semibold text-foreground print:text-black">
                          {project.title}
                        </h3>
                        <span className="text-xs tabular-nums text-muted-foreground print:text-neutral-600">
                          {project.category} · {project.year}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed print:text-neutral-800">
                        {project.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 print:text-neutral-600">
                        Stack: {project.tags.join(", ")}
                        {project.link ? ` · ${project.link.replace(/^https?:\/\//, "")}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Pendidikan */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 print:text-neutral-600">
                  Pendidikan
                </h2>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-sm font-semibold text-foreground print:text-black">
                    {education.degree}{" "}
                    <span className="font-normal text-muted-foreground print:text-neutral-700">
                      · {education.institution}
                    </span>
                  </h3>
                  <span className="text-xs tabular-nums text-muted-foreground print:text-neutral-600">
                    {education.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed print:text-neutral-700">
                  {education.description}
                </p>
              </section>

              {/* Kemampuan Teknis */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5 print:text-neutral-600">
                  Kemampuan Teknis
                </h2>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  {skillCategories.map((cat) => (
                    <p key={cat.id} className="leading-relaxed text-foreground/90 print:text-black">
                      <span className="font-semibold text-foreground print:text-black">
                        {cat.title}:
                      </span>{" "}
                      {cat.skills.map((s) => s.name).join(", ")}
                    </p>
                  ))}
                </div>
              </section>

              {/* Sertifikasi */}
              {certifications.length > 0 && (
                <section>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 print:text-neutral-600">
                    Sertifikasi
                  </h2>
                  <ul className="space-y-1 text-xs sm:text-sm text-foreground/90 list-disc pl-4 print:text-black">
                    {certifications.map((cert) => (
                      <li key={`${cert.title}-${cert.year}`}>
                        {cert.title} - {cert.issuer} ({cert.date || cert.year})
                        {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </article>
        </main>

        <div className="no-print">
          <Footer />
        </div>
      </div>
    </>
  );
}
