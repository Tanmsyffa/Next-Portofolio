import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { skillCategories, additionalExpertise } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";

function LevelGauge({ tier, level }) {
  return (
    <div className="flex items-center justify-between gap-2" aria-label={`Tingkat keahlian: ${level}`}>
      <span className="text-[11px] font-medium text-muted-foreground">
        {level}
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
  const [activeDomain, setActiveDomain] = useState("all");

  const visibleCategories =
    activeDomain === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeDomain);

  const totalTools = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

  return (
    <section id="kemampuan" className="py-12 sm:py-20 lg:py-24 border-t border-foreground/[0.07] relative">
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
            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
              Kemampuan Teknis
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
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
        </motion.div>

        {/* Open Horizontal Domain Bands with Spaced Interactive Spatial Tiles */}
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
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    onMouseMove={handleSpatialPointerMove}
                    className="spatial-panel group rounded-xl p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 min-h-[86px]"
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
                          className="w-6 h-5 rounded-md border border-foreground/[0.1] bg-foreground/[0.04] text-[10px] font-semibold tracking-tight text-foreground inline-flex items-center justify-center shrink-0"
                        >
                          {skill.monogram}
                        </span>
                      )}
                      <span className="text-xs sm:text-[13px] font-medium text-foreground leading-snug break-words">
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
          ))}
        </div>

        {/* Open Airy Hairline Grid for Engineering Standards */}
        <motion.div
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
        </motion.div>
      </motion.div>
    </section>
  );
}
