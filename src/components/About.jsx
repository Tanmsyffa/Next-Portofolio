import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  GraduationCap,
  Briefcase,
  Award,
  Eye,
  X,
  ExternalLink,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { m } from "framer-motion";
import { personalInfo, education, experiences, certifications } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";
import { trapFocusKeyDown } from "@/lib/focusTrap";
import { usePortfolioStyle } from "@/lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "@/components/StyleMotionText";
import ScrollMediaFrame from "@/components/ScrollMediaFrame";

const corePrinciples = [
  "Clean Architecture",
  "Database Optimization",
  "Responsive UI",
];

export default function About() {
  const activeStyle = usePortfolioStyle();
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);
  const [activePage, setActivePage] = useState(0);
  const closeCertButtonRef = useRef(null);
  const lastCertTriggerRef = useRef(null);

  const selectedCert =
    selectedCertIndex !== null ? certifications[selectedCertIndex] || null : null;

  useEffect(() => {
    if (!selectedCert) return;

    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    const frame = requestAnimationFrame(() => closeCertButtonRef.current?.focus());

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCertIndex(null);
      } else if (e.key === "ArrowRight") {
        setActivePage(0);
        setSelectedCertIndex((prev) =>
          prev === null ? 0 : (prev + 1) % certifications.length
        );
      } else if (e.key === "ArrowLeft") {
        setActivePage(0);
        setSelectedCertIndex((prev) =>
          prev === null ? 0 : (prev - 1 + certifications.length) % certifications.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      lastCertTriggerRef.current?.focus?.();
    };
  }, [selectedCert]);

  const openCertModal = (index, e) => {
    lastCertTriggerRef.current = e.currentTarget;
    setActivePage(0);
    setSelectedCertIndex(index);
  };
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
          {activeStyle === "cinematic" ? (
            <CinematicRevealText
              key="cinematic-about-h2"
              as="h2"
              text="Latar belakang & prinsip kerja"
              className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground"
            />
          ) : activeStyle === "kinetic" ? (
            <KineticMaskHeading
              key="kinetic-about-h2"
              as="h2"
              text="Latar belakang & prinsip kerja"
              className="text-2xl sm:text-4xl tracking-tight text-foreground"
            />
          ) : (
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Latar belakang &amp; prinsip kerja
            </h2>
          )}
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-10 sm:mb-14">
          <m.div variants={fadeUpVariant} className="lg:col-span-7 flex flex-col justify-between">
            {activeStyle === "cinematic" ? (
              <CinematicRevealText
                key="cinematic-about-h3"
                as="h3"
                text="Menulis kode yang terstruktur rapi dan siap dijalankan di lingkungan produksi."
                className="text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-3 leading-snug"
              />
            ) : (
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground mb-3 leading-snug">
                Menulis kode yang terstruktur rapi dan siap dijalankan di lingkungan produksi.
              </h3>
            )}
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

        {certifications.length > 0 && (
          <div className="mt-10 sm:mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
                  Sertifikasi &amp; Kredensial
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Ketuk kartu untuk melihat pratinjau penuh atau membuka dokumen PDF resmi.
                </p>
              </div>
              <span className="text-xs tabular-nums text-muted-foreground">
                {certifications.length} sertifikat
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
              {certifications.map((cert, index) => {
                const isLead = index === 0;
                const cover = cert.previewImages?.[0];
                return (
                  <button
                    key={`${cert.title}-${cert.year}`}
                    type="button"
                    onClick={(e) => openCertModal(index, e)}
                    onMouseMove={handleSpatialPointerMove}
                    className={`spatial-panel rounded-2xl p-4 sm:p-5 text-left group transition-all hover:border-foreground/20 active:scale-[0.99] ${
                      isLead
                        ? "sm:col-span-2 xl:col-span-3 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center"
                        : "flex flex-col justify-between gap-3.5"
                    }`}
                  >
                    {cover && (
                      <div
                        className={`relative z-10 w-full overflow-hidden rounded-xl border border-foreground/[0.08] bg-secondary ${
                          isLead ? "sm:col-span-5 aspect-[16/10]" : "aspect-[16/10]"
                        }`}
                      >
                        <ScrollMediaFrame
                          activeStyle={activeStyle}
                          intensity={0.65}
                          className="relative w-full h-full"
                        >
                          <Image
                            src={cover.src}
                            alt={`Pratinjau ${cert.title}`}
                            fill
                            className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                            sizes={isLead ? "(max-width: 640px) 100vw, 400px" : "(max-width: 640px) 100vw, 460px"}
                          />
                        </ScrollMediaFrame>
                        {cert.previewImages.length > 1 && (
                          <span className="absolute bottom-2 right-2 z-10 px-2 py-0.5 rounded-md bg-background/85 border border-foreground/[0.12] text-[10px] font-medium text-foreground tabular-nums">
                            {cert.previewImages.length} halaman
                          </span>
                        )}
                      </div>
                    )}

                    <div
                      className={`relative z-10 min-w-0 flex flex-col justify-between gap-3 ${
                        isLead ? "sm:col-span-7" : "flex-1"
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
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

                      <div className="flex items-center justify-between pt-2.5 border-t border-foreground/[0.07] text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        <span className="inline-flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Lihat Pratinjau</span>
                        </span>
                        <span className="text-[11px] tabular-nums">PDF</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </m.div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-[75] bg-background/85 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedCertIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => trapFocusKeyDown(e, e.currentTarget)}
            className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl border border-foreground/[0.12] bg-card p-4 sm:p-7 shadow-2xl my-auto"
          >
            <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-foreground/[0.08]">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1 tabular-nums">
                  {selectedCert.issuer} · {selectedCert.date || selectedCert.year}
                  {selectedCert.credentialId ? ` · No: ${selectedCert.credentialId}` : ""}
                </p>
                <h3
                  id="cert-modal-title"
                  className="text-base sm:text-xl font-semibold tracking-tight text-foreground leading-snug"
                >
                  {selectedCert.title}
                </h3>
                {selectedCert.note && (
                  <p className="text-xs text-muted-foreground mt-1">{selectedCert.note}</p>
                )}
              </div>

              <button
                ref={closeCertButtonRef}
                type="button"
                onClick={() => setSelectedCertIndex(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl inline-flex items-center justify-center border border-foreground/[0.08] text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] shrink-0 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {selectedCert.previewImages && selectedCert.previewImages.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5 mb-3">
                {selectedCert.previewImages.map((page, pageIdx) => {
                  const isCurrent = pageIdx === activePage;
                  return (
                    <button
                      key={page.src}
                      type="button"
                      onClick={() => setActivePage(pageIdx)}
                      aria-pressed={isCurrent}
                      className={`min-h-[44px] sm:min-h-[36px] px-3 rounded-xl text-xs font-medium border transition-colors ${
                        isCurrent
                          ? "bg-foreground text-background border-foreground"
                          : "border-foreground/[0.08] bg-foreground/[0.03] text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {page.label}
                    </button>
                  );
                })}
              </div>
            )}

            {selectedCert.previewImages?.[activePage] && (
              <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden border border-foreground/[0.08] bg-secondary mb-5">
                <Image
                  src={selectedCert.previewImages[activePage].src}
                  alt={`${selectedCert.title} - ${selectedCert.previewImages[activePage].label}`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 720px"
                  priority
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-foreground/[0.08]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActivePage(0);
                    setSelectedCertIndex(
                      (selectedCertIndex - 1 + certifications.length) % certifications.length
                    );
                  }}
                  aria-label="Sertifikat sebelumnya"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl inline-flex items-center justify-center border border-foreground/[0.08] text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs tabular-nums text-muted-foreground px-1">
                  {selectedCertIndex + 1} / {certifications.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActivePage(0);
                    setSelectedCertIndex((selectedCertIndex + 1) % certifications.length);
                  }}
                  aria-label="Sertifikat berikutnya"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-xl inline-flex items-center justify-center border border-foreground/[0.08] text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={selectedCert.credentialUrl}
                  download
                  className="min-h-[44px] sm:min-h-[40px] flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] text-foreground text-xs font-medium hover:bg-foreground/[0.06] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unduh PDF</span>
                </a>
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] sm:min-h-[40px] flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <span>Buka PDF Asli</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
