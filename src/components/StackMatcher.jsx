import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { navigateToSection } from "@/lib/sectionNav";
import { Check, ArrowUpRight, FileText, RotateCcw } from "lucide-react";
import { skillCategories, projects } from "@/data/portfolioData";
import { handleSpatialPointerMove } from "@/lib/animations";

const ALL_SKILLS = skillCategories.flatMap((cat) =>
  cat.skills.map((s) => ({
    ...s,
    domain: cat.shortLabel,
  }))
);

function projectMatchesSkill(project, skill) {
  const query = (skill.projectQuery || skill.name).toLowerCase();
  return (
    project.title.toLowerCase().includes(query) ||
    project.description.toLowerCase().includes(query) ||
    project.category.toLowerCase().includes(query) ||
    project.tags.some((tag) => tag.toLowerCase().includes(query))
  );
}

export default function StackMatcher() {
  const [selectedNames, setSelectedNames] = useState(["Next.js", "TypeScript"]);
  const router = useRouter();

  const toggleSkill = (name) => {
    setSelectedNames((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const selectedSkills = useMemo(
    () => ALL_SKILLS.filter((s) => selectedNames.includes(s.name)),
    [selectedNames]
  );

  const matchedProjects = useMemo(() => {
    if (selectedSkills.length === 0) return [];
    return projects
      .map((project) => {
        const matched = selectedSkills.filter((sk) => projectMatchesSkill(project, sk));
        return { project, matchedSkills: matched };
      })
      .filter((item) => item.matchedSkills.length > 0)
      .sort((a, b) => b.matchedSkills.length - a.matchedSkills.length);
  }, [selectedSkills]);

  const handleDiscussSelected = () => {
    const list = selectedNames.join(", ");
    const message = `Halo Sultan, kami sedang mencari developer dengan keahlian ${list} dan ingin berdiskusi lebih lanjut.`;
    try {
      sessionStorage.setItem("portfolio:prefill-contact", message);
    } catch {
      // Ignore storage failures in private browsing modes.
    }
    window.dispatchEvent(
      new CustomEvent("portfolio:prefill-contact", {
        detail: { message },
      })
    );
    navigateToSection(router, "kontak");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
            Stack Match untuk Rekruter &amp; Klien
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Centang teknologi yang sedang dicari timmu untuk langsung melihat tingkat penguasaan dan proyek bukti nyatanya.
          </p>
        </div>

        {selectedNames.length > 0 && (
          <button
            type="button"
            onClick={() => setSelectedNames([])}
            className="min-h-[44px] sm:min-h-[38px] self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Pilihan</span>
          </button>
        )}
      </div>

      <div className="spatial-panel rounded-2xl p-5 sm:p-6">
        <div className="relative z-10 space-y-5">
          {skillCategories.map((cat) => (
            <div key={cat.id}>
              <p className="text-xs font-medium text-muted-foreground mb-2.5">
                {cat.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => {
                  const isChecked = selectedNames.includes(skill.name);
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => toggleSkill(skill.name)}
                      className={`min-h-[44px] sm:min-h-[36px] px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 border transition-all ${
                        isChecked
                          ? "bg-foreground text-background border-foreground"
                          : "border-foreground/[0.08] bg-foreground/[0.03] text-muted-foreground hover:text-foreground hover:border-foreground/20"
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>{skill.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedSkills.length === 0 ? (
        <div className="spatial-panel rounded-2xl p-8 text-center">
          <p className="text-sm font-medium text-foreground mb-1">
            Belum ada teknologi yang dipilih
          </p>
          <p className="text-xs text-muted-foreground">
            Pilih minimal satu teknologi di atas untuk melihat bukti proyek yang sesuai dari portofolio ini.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="spatial-panel rounded-2xl p-5 sm:p-6">
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-foreground/[0.07]">
              <div>
                <p className="text-xs text-muted-foreground mb-1 tabular-nums">
                  {selectedSkills.length} teknologi dipilih · {matchedProjects.length} proyek bukti ditemukan
                </p>
                <h3 className="text-base sm:text-lg font-semibold text-foreground tracking-tight">
                  Ringkasan Kecocokan Nyata
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <Link
                  href="/cv"
                  className="min-h-[44px] sm:min-h-[38px] flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lihat CV</span>
                </Link>
                <button
                  type="button"
                  onClick={handleDiscussSelected}
                  className="min-h-[44px] sm:min-h-[38px] flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <span>Diskusikan Kebutuhan Ini</span>
                </button>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {selectedSkills.map((sk) => (
                <div
                  key={sk.name}
                  className="rounded-xl border border-foreground/[0.08] bg-foreground/[0.03] px-3.5 py-3 flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-foreground">{sk.name}</span>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {sk.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {matchedProjects.length === 0 ? (
            <div className="spatial-panel rounded-2xl p-6 text-center">
              <p className="text-sm text-muted-foreground">
                Teknologi tersebut termasuk keahlian dasar yang digunakan di berbagai proyek, namun tidak tercantum sebagai tag khusus pada proyek tertentu.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchedProjects.map(({ project, matchedSkills }) => (
                <Link
                  key={project.id}
                  href={`/proyek/${project.id}`}
                  onMouseMove={handleSpatialPointerMove}
                  className="spatial-panel rounded-2xl p-5 flex flex-col justify-between gap-4 group"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-lg bg-foreground/[0.06] text-foreground font-medium tabular-nums">
                        Cocok {matchedSkills.length}/{selectedSkills.length}
                      </span>
                      <span className="tabular-nums">
                        {project.category} · {project.year}
                      </span>
                    </div>
                    <h4 className="text-base font-semibold tracking-tight text-foreground mb-1.5">
                      {project.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-2 pt-3 border-t border-foreground/[0.07]">
                    <div className="flex flex-wrap gap-1.5">
                      {matchedSkills.map((sk) => (
                        <span
                          key={sk.name}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-foreground text-background"
                        >
                          {sk.name}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
