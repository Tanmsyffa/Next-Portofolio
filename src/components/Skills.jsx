import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { skillCategories, additionalExpertise, projects } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";
import { scrollToSection } from "@/lib/sectionNav";
import { usePortfolioStyle } from "@/lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "@/components/StyleMotionText";

const countMatchingProjects = (query) => {
  if (!query) return 0;
  const q = query.toLowerCase();
  return projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  ).length;
};

function LevelGauge({ tier, level, projectCount }) {
  return (
    <div className="flex items-center justify-between gap-2" aria-label={`Tingkat keahlian: ${level}`}>
      <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
        {projectCount > 0 ? `${level} · ${projectCount} proyek` : level}
      </span>
      <span className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-[3px] w-3 rounded-full transition-colors duration-200 ${
              step <= tier
                ? "bg-foreground/70 group-hover:bg-foreground"
                : "bg-foreground/[0.12]"
            }`}
          />
        ))}
      </span>
    </div>
  );
}

export default function Skills() {
  const activeStyle = usePortfolioStyle();
  const [activeDomain, setActiveDomain] = useState("all");
  const [kineticTab, setKineticTab] = useState(skillCategories[0]?.id || "frontend");

  const activeKineticCategory =
    skillCategories.find((cat) => cat.id === kineticTab) || skillCategories[0];

  const visibleCategories =
    activeDomain === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeDomain);

  const totalTools = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

  const handleSkillClick = (query) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:filter-project", { detail: { query } })
    );
    scrollToSection("proyek");
  };

  return (
    <section id="kemampuan" className="kinetic-dark-band py-12 sm:py-20 lg:py-24 border-t border-foreground/[0.07] relative">
      <m.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {activeStyle === "kinetic" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">
                Kemampuan Teknis
              </p>
              <KineticMaskHeading
                key="kinetic-skills-split-h2"
                as="h2"
                text="Apa yang bisa saya bangun"
                className="text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground mb-5 leading-[1.04]"
              />
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Dari antarmuka web modern berbasis Next.js dan React, sistem informasi backend Laravel &amp; Node.js, hingga aplikasi mobile Android menggunakan Flutter dan Java.
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Klik teknologi di kartu sebelah untuk langsung memfilter daftar proyek, atau buka{" "}
                <Link
                  href="/eksplorasi?tab=stack"
                  className="font-medium text-foreground underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  Stack Match Rekruter
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-7 spatial-panel rounded-[24px] p-5 sm:p-7">
              <div
                role="tablist"
                aria-label="Kategori kemampuan interaktif"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-4 mb-5 border-b border-foreground/[0.1]"
              >
                {skillCategories.map((cat) => {
                  const isTabActive = activeKineticCategory.id === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isTabActive}
                      onClick={() => setKineticTab(cat.id)}
                      className={`min-h-[44px] sm:min-h-[38px] px-4 rounded-full text-xs font-medium uppercase tracking-wide whitespace-nowrap transition-all shrink-0 ${
                        isTabActive
                          ? "bg-[#141414] text-[#f5efe6] dark:bg-[#f5efe6] dark:text-[#141414]"
                          : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06]"
                      }`}
                    >
                      {cat.shortLabel}
                    </button>
                  );
                })}
              </div>

              <m.div
                key={activeKineticCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1.5">
                  {activeKineticCategory.index} · {activeKineticCategory.title}
                </p>
                <p className="text-sm sm:text-base text-foreground leading-relaxed mb-6">
                  {activeKineticCategory.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {activeKineticCategory.skills.map((skill) => {
                    const matchCount = countMatchingProjects(skill.projectQuery);
                    const isInteractive = matchCount > 0;
                    if (isInteractive) {
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => handleSkillClick(skill.projectQuery)}
                          className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-2 px-4 rounded-full bg-[#141414] text-[#f5efe6] dark:bg-[#f5efe6] dark:text-[#141414] text-xs font-medium hover:opacity-85 active:scale-[0.98] transition-all"
                        >
                          <span>{skill.name}</span>
                          <span className="opacity-70 tabular-nums">({matchCount})</span>
                        </button>
                      );
                    }
                    return (
                      <span
                        key={skill.name}
                        className="min-h-[36px] inline-flex items-center px-4 rounded-full border border-foreground/15 text-foreground text-xs font-medium"
                      >
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </m.div>
            </div>
          </div>
        ) : (
        <>
        <m.div
          variants={fadeUpVariant}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
              Kemampuan Teknis
            </p>
            {activeStyle === "cinematic" ? (
              <CinematicRevealText
                key="cinematic-skills-h2"
                as="h2"
                text="Teknologi & keahlian"
                className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground"
              />
            ) : activeStyle === "kinetic" ? (
              <KineticMaskHeading
                key="kinetic-skills-h2"
                as="h2"
                text="Teknologi & keahlian"
                className="text-2xl sm:text-4xl tracking-tight text-foreground"
              />
            ) : (
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                Teknologi &amp; keahlian
              </h2>
            )}
            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
              Klik teknologi yang memiliki jumlah proyek untuk langsung memfilter daftar proyek, atau buka{" "}
              <Link
                href="/eksplorasi?tab=stack"
                className="font-medium text-foreground underline underline-offset-4 hover:opacity-75 transition-opacity"
              >
                Stack Match Rekruter
              </Link>
              .
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori kemampuan"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDomain === "all"}
              onClick={() => setActiveDomain("all")}
              className={`min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap border transition-all shrink-0 ${
                activeDomain === "all"
                  ? "bg-foreground text-background border-foreground"
                  : "bg-card/55 text-muted-foreground border-foreground/[0.08] hover:text-foreground hover:border-foreground/20 active:scale-[0.98]"
              }`}
            >
              Semua <span className="tabular-nums opacity-70 ml-1">{totalTools}</span>
            </button>
            {skillCategories.map((cat) => {
              const isSelected = activeDomain === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDomain(cat.id)}
                  className={`min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap border transition-all shrink-0 ${
                    isSelected
                      ? "bg-foreground text-background border-foreground"
                      : "bg-card/55 text-muted-foreground border-foreground/[0.08] hover:text-foreground hover:border-foreground/20 active:scale-[0.98]"
                  }`}
                >
                  {cat.shortLabel}
                  <span className="tabular-nums opacity-70 ml-1">{cat.skills.length}</span>
                </button>
              );
            })}
          </div>
        </m.div>

        <div className="divide-y divide-foreground/[0.07] border-t border-foreground/[0.07]">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 lg:pr-4">
                <div className="flex items-baseline gap-2.5 mb-1.5">
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {category.index}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground tracking-tight">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {category.skills.map((skill) => {
                  const matchCount = countMatchingProjects(skill.projectQuery);
                  const isInteractive = matchCount > 0;
                  const innerContent = (
                    <>
                      <div className="flex items-start justify-between gap-2 min-w-0 relative z-10 w-full">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {skill.icon ? (
                            <div className="w-5 h-5 relative shrink-0">
                              <Image
                                src={skill.icon}
                                alt=""
                                fill
                                className={`object-contain ${skill.invertInDark ? "dark:invert" : ""}`}
                                sizes="20px"
                              />
                            </div>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="w-6 h-5 rounded-md border border-foreground/[0.1] bg-foreground/[0.04] text-[10px] font-semibold tracking-tight text-foreground inline-flex items-center justify-center shrink-0"
                            >
                              {skill.monogram}
                            </span>
                          )}
                          <span className="text-xs sm:text-[13px] font-medium text-foreground leading-snug break-words text-left">
                            {skill.name}
                          </span>
                        </div>
                        {isInteractive && (
                          <ArrowUpRight
                            className="w-3.5 h-3.5 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-foreground shrink-0 transition-all"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="relative z-10 w-full">
                        <LevelGauge
                          tier={skill.tier}
                          level={skill.level}
                          projectCount={matchCount}
                        />
                      </div>
                    </>
                  );

                  if (isInteractive) {
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => handleSkillClick(skill.projectQuery)}
                        onMouseMove={handleSpatialPointerMove}
                        aria-label={`Lihat ${matchCount} proyek yang menggunakan ${skill.name}`}
                        className="spatial-panel group rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 min-h-[86px] text-left active:scale-[0.98]"
                      >
                        {innerContent}
                      </button>
                    );
                  }

                  return (
                    <div
                      key={skill.name}
                      onMouseMove={handleSpatialPointerMove}
                      className="spatial-panel group rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 min-h-[86px]"
                    >
                      {innerContent}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <m.div
          variants={fadeUpVariant}
          className="mt-8 sm:mt-12 pt-8 sm:pt-10 border-t border-foreground/[0.07]"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-7">
            <h3 className="text-base sm:text-lg font-semibold text-foreground tracking-tight">
              Metodologi &amp; Standar Pengerjaan
            </h3>
            <p className="text-xs tabular-nums text-muted-foreground">
              {additionalExpertise.length} prinsip kerja inti
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {additionalExpertise.map((item, index) => (
              <div
                key={item.name}
                className="pt-4 border-t border-foreground/[0.08] flex flex-col gap-1.5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-sm font-semibold text-foreground tracking-tight leading-snug">
                    {item.name}
                  </h4>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </m.div>
        </>
        )}
      </m.div>
    </section>
  );
}
