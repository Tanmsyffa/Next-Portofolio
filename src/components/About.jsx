import React from "react";
import { GraduationCap, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { personalInfo, education, experiences } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";

const corePrinciples = [
  "Clean Architecture",
  "Database Optimization",
  "Responsive UI",
];

export default function About() {
  return (
    <section id="tentang" className="py-12 sm:py-20 lg:py-24 border-t border-border">
      <motion.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {/* Header */}
        <motion.div variants={fadeUpVariant} className="mb-8 sm:mb-12">
          <p className="text-xs font-mono text-accent mb-2">
            01 / Tentang Saya
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Latar belakang &amp; prinsip kerja
          </h2>
        </motion.div>

        {/* Row 1: Open Editorial Bio + Education Spec Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-10 sm:mb-14">
          <motion.div variants={fadeUpVariant} className="lg:col-span-7 flex flex-col justify-between">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 leading-snug">
              Fokus pada kode yang bersih, terukur, dan siap dipakai di produksi.
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              {personalInfo.bio}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {personalInfo.subBio}
            </p>

            <div className="mt-6 pt-5 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-3">
              {corePrinciples.map((principle, idx) => (
                <div key={principle} className="flex items-baseline gap-2">
                  <span className="font-mono text-[11px] text-accent">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    {principle}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            onMouseMove={handleSpatialPointerMove}
            className="spatial-panel lg:col-span-5 rounded-lg border border-border p-5 sm:p-6"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border">
                <div className="inline-flex items-center gap-2 text-foreground">
                  <GraduationCap className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span className="text-xs font-semibold text-muted-foreground">
                    Pendidikan Formal
                  </span>
                </div>
                <span className="text-[11px] font-mono text-muted-foreground whitespace-nowrap">
                  {education.period}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-foreground mb-0.5">
                {education.degree}
              </h3>
              <p className="text-xs font-medium text-foreground/85 mb-3">
                {education.institution}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {education.description}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Experience Hairline Ledger */}
        <div>
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
              Pengalaman
            </h3>
            <span className="text-xs font-mono text-muted-foreground">
              {experiences.length} rekam jejak
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.title}
                variants={fadeUpVariant}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel p-5 sm:p-6 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <Briefcase className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span className="font-mono text-[11px] text-accent">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium">{exp.type}</span>
                    </div>
                    <span className="text-[11px] font-mono text-muted-foreground whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-foreground mb-0.5">
                    {exp.title}
                  </h4>
                  <p className="text-xs font-medium text-foreground/85 mb-3">
                    {exp.scope}
                  </p>
                  {exp.description && (
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 pb-3 border-b border-border/70">
                      {exp.description}
                    </p>
                  )}

                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
