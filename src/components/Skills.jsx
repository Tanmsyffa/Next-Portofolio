import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { skillCategories, additionalExpertise } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";

function LevelGauge({ tier, level }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Tingkat keahlian: ${level}`}>
      <span className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-1 w-3 rounded-[1px] transition-colors duration-200 ${
              step <= tier
                ? "bg-foreground/75 group-hover:bg-accent"
                : "bg-border"
            }`}
          />
        ))}
      </span>
      <span className="text-[11px] font-mono text-muted-foreground">
        {level}
      </span>
    </div>
  );
}

export default function Skills() {
  const [activeDomain, setActiveDomain] = useState("all");

  const visibleCategories =
    activeDomain === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeDomain);

  const totalTools = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <section id="kemampuan" className="py-12 sm:py-20 lg:py-24 border-t border-border relative">
      <motion.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {/* Header & Domain Switcher */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12"
        >
          <div>
            <p className="text-xs font-mono text-accent mb-2">
              03 / Kemampuan Teknis
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Teknologi &amp; keahlian
            </h2>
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
              className={`min-h-[44px] px-3.5 rounded-md text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                activeDomain === "all"
                  ? "bg-foreground text-background border-foreground font-semibold"
                  : "bg-card/60 text-muted-foreground border-border hover:text-foreground hover:border-foreground/30 active:scale-[0.98]"
              }`}
            >
              Semua <span className="font-mono opacity-75 ml-1">{totalTools}</span>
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
                  className={`min-h-[44px] px-3.5 rounded-md text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                    isSelected
                      ? "bg-foreground text-background border-foreground font-semibold"
                      : "bg-card/60 text-muted-foreground border-border hover:text-foreground hover:border-foreground/30 active:scale-[0.98]"
                  }`}
                >
                  {cat.shortLabel}
                  <span className="font-mono opacity-75 ml-1">{cat.skills.length}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Architectural Spatial Domain Bands */}
        <div className="divide-y divide-border border-t border-b border-border">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 lg:pr-4">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="font-mono text-xs text-accent">{category.index}</span>
                  <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="lg:col-span-8 relative">
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-2 -left-2 font-mono text-[10px] leading-none text-muted-foreground/60 select-none"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-2 -right-2 font-mono text-[10px] leading-none text-muted-foreground/60 select-none"
                >
                  +
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-border border border-border">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      onMouseMove={handleSpatialPointerMove}
                      className="spatial-panel group p-3.5 sm:p-4 flex flex-col justify-between gap-3 min-h-[86px] hover:bg-card/90"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 relative z-10">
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
                            className="w-6 h-5 rounded-sm border border-border bg-secondary/80 text-[10px] font-mono font-semibold text-foreground inline-flex items-center justify-center shrink-0 group-hover:border-accent/60 group-hover:text-accent transition-colors"
                          >
                            {skill.monogram}
                          </span>
                        )}
                        <span className="text-xs sm:text-[13px] font-semibold text-foreground leading-snug break-words">
                          {skill.name}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <LevelGauge tier={skill.tier} level={skill.level} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Open Numbered Hairline Ledger for Engineering Standards */}
        <motion.div variants={fadeUpVariant} className="mt-12 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
              Metodologi &amp; Standar Pengerjaan
            </h3>
            <p className="text-xs font-mono text-muted-foreground">
              {additionalExpertise.length} prinsip kerja inti
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {additionalExpertise.map((item, index) => (
              <div
                key={item.name}
                onMouseMove={handleSpatialPointerMove}
                className="spatial-panel group p-5 sm:p-6 flex flex-col gap-2 hover:bg-card/90"
              >
                <div className="flex items-baseline justify-between gap-3 relative z-10">
                  <h4 className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                    {item.name}
                  </h4>
                  <span className="font-mono text-[11px] text-muted-foreground group-hover:text-accent transition-colors shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed relative z-10">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
