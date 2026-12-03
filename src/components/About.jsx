import React from "react";
import { GraduationCap, Briefcase, Award, ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { personalInfo, education, experiences, certifications } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";

const corePrinciples = [
  "Clean Architecture",
  "Database Optimization",
  "Responsive UI",
];

export default function About() {
  return (
    <section id="tentang" className="py-12 sm:py-20 lg:py-24 border-t border-foreground/[0.07]">
      <m.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <m.div variants={fadeUpVariant} className="mb-8 sm:mb-12">
          <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
            Tentang Saya
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Latar belakang &amp; prinsip kerja
          </h2>
        </m.div>

        {/* Row 1: Editorial Bio + Education Spatial Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-10 sm:mb-14">
          <m.div variants={fadeUpVariant} className="lg:col-span-7 flex flex-col justify-between">
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground mb-3 leading-snug">
              Fokus pada kode yang bersih, terukur, dan siap dipakai di produksi.
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              {personalInfo.bio}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {personalInfo.subBio}
            </p>

            <div className="mt-6 pt-5 border-t border-foreground/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-3">
              {corePrinciples.map((principle, idx) => (
                <div key={principle} className="flex items-baseline gap-2">
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium text-foreground">
                    {principle}
                  </span>
                </div>
              ))}
            </div>
          </m.div>

          <m.div
            variants={fadeUpVariant}
            onMouseMove={handleSpatialPointerMove}
            className="spatial-panel lg:col-span-5 rounded-2xl p-5 sm:p-6"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-foreground/[0.07]">
                <div className="inline-flex items-center gap-2 text-muted-foreground">
                  <GraduationCap className="w-4 h-4 text-foreground" aria-hidden="true" />
                  <span className="text-xs font-medium">Pendidikan Formal</span>
                </div>
                <span className="text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                  {education.period}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground mb-0.5">
                {education.degree}
              </h3>
              <p className="text-xs font-medium text-foreground/80 mb-3">
                {education.institution}
              </p>
              <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                {education.description}
              </p>
            </div>
          </m.div>
        </div>

        {/* Row 2: Experience Spatial Cards */}
        <div>
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
              Pengalaman
            </h3>
            <span className="text-xs tabular-nums text-muted-foreground">
              {experiences.length} rekam jejak
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {experiences.map((exp, idx) => (
              <m.article
                key={exp.title}
                variants={fadeUpVariant}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-foreground/[0.07]">
                    <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <Briefcase className="w-4 h-4 text-foreground shrink-0" aria-hidden="true" />
                      <span className="font-medium tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium">{exp.type}</span>
                    </div>
                    <span className="text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-semibold tracking-tight text-foreground mb-0.5">
                    {exp.title}
                  </h4>
                  <p className="text-xs font-medium text-foreground/80 mb-3">
                    {exp.scope}
                  </p>
                  {exp.description && (
                    <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed mb-4 pb-3.5 border-b border-foreground/[0.06]">
                      {exp.description}
                    </p>
                  )}

                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1 h-1 rounded-full bg-foreground/45 mt-1.5 shrink-0"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </m.article>
            ))}
          </div>
        </div>

        {/* Optional Verified Certifications */}
        {certifications.length > 0 && (
          <div className="mt-10 sm:mt-12">
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
                Sertifikasi &amp; Kredensial
              </h3>
              <span className="text-xs tabular-nums text-muted-foreground">
                {certifications.length} sertifikat
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {certifications.map((cert) => (
                <a
                  key={`${cert.title}-${cert.year}`}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={handleSpatialPointerMove}
                  className="spatial-panel rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3 min-w-0 relative z-10">
                    <Award className="w-4 h-4 text-foreground shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground tracking-tight leading-snug">
                        {cert.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {cert.issuer} · <span className="tabular-nums">{cert.date || cert.year}</span>
                      </p>
                      {(cert.credentialId || cert.note) && (
                        <p className="text-[11px] text-muted-foreground/85 mt-0.5 tabular-nums break-words">
                          {cert.note || `No: ${cert.credentialId}`}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0 relative z-10 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </m.div>
    </section>
  );
}
