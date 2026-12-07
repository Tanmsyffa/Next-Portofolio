import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail, Github, Linkedin, MapPin, FileText } from "lucide-react";
import { personalInfo, education, projects, certifications } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer } from "@/lib/animations";
import { scrollToSection } from "@/lib/sectionNav";
import { usePortfolioStyle } from "@/lib/usePortfolioStyle";
import { CinematicRevealText, KineticTypewriterText } from "@/components/StyleMotionText";

const HERO_HEADLINE =
  "Membangun aplikasi web full-stack dan Android yang rapi untuk penggunaan nyata.";

function CinematicHeroScrollytelling({ githubSocial, linkedinSocial }) {
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // 3 smooth Ori Koji narrative beats synced with the 3D prism rotation
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.28, 0.42], [1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0, 0.42], [0, -48]);
  const beat1PointerEvents = useTransform(scrollYProgress, (v) => (v > 0.36 ? "none" : "auto"));

  const beat2Opacity = useTransform(scrollYProgress, [0.28, 0.44, 0.66, 0.78], [0, 1, 1, 0]);
  const beat2Y = useTransform(scrollYProgress, [0.28, 0.46, 0.78], [44, 0, -36]);

  const beat3Opacity = useTransform(scrollYProgress, [0.68, 0.82, 1], [0, 1, 1]);
  const beat3Y = useTransform(scrollYProgress, [0.68, 0.85], [40, 0]);

  return (
    <section id="beranda" ref={stageRef} className="relative">
      {/* Desktop: true sticky 3-beat scrollytelling stage (Ori Koji rhythm) */}
      <div className="hidden lg:block min-h-[210vh] relative">
        <div className="sticky top-16 h-[calc(100dvh-4rem)] flex items-center">
          <div className="relative w-full h-full flex items-center">
            {/* Beat 1: Full-stage Hero statement */}
            <m.div
              style={{ opacity: beat1Opacity, y: beat1Y, pointerEvents: beat1PointerEvents }}
              className="absolute inset-0 flex flex-col justify-center max-w-2xl"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground mb-4">
                <span className="font-medium cinematic-accent-text">{personalInfo.role}</span>
                <span aria-hidden="true" className="text-foreground/25">/</span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{personalInfo.status}</span>
                </span>
              </div>

              <CinematicRevealText
                as="h1"
                immediate
                text={HERO_HEADLINE}
                className="text-[clamp(2.4rem,4.6vw,3.6rem)] font-medium tracking-[-0.03em] text-foreground leading-[1.06] mb-5"
              />

              <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-8">
                Halo, saya <span className="font-medium text-foreground">{personalInfo.name}</span>.
                Mahasiswa {education.degree.replace("S1 ", "")} di {education.institution} yang berfokus
                pada pengembangan web full-stack dan aplikasi mobile Android.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <Link
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("proyek");
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <span>Lihat Proyek</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("kontak");
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center px-6 rounded-full border border-foreground/20 bg-card/70 text-foreground text-sm font-medium hover:border-foreground/45 transition-all"
                >
                  <span>Hubungi Saya</span>
                </Link>
                <Link
                  href="/cv"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 rounded-full border border-foreground/20 bg-card/70 text-muted-foreground hover:text-foreground text-sm font-medium transition-all"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat CV</span>
                </Link>
              </div>

              <div className="flex items-center gap-5 text-xs text-muted-foreground">
                {githubSocial && (
                  <a href={githubSocial.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{githubSocial.name}</span>
                  </a>
                )}
                {linkedinSocial && (
                  <a href={linkedinSocial.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{linkedinSocial.name}</span>
                  </a>
                )}
                <a href={`mailto:${personalInfo.contact.email}`} className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{personalInfo.contact.email}</span>
                </a>
              </div>
            </m.div>

            {/* Beat 2: Right-aligned editorial spotlight while 3D prism pivots vertically on the left */}
            <m.div
              style={{ opacity: beat2Opacity, y: beat2Y }}
              className="absolute inset-0 flex items-center justify-end pointer-events-none"
            >
              <div className="w-full max-w-lg pl-8">
                <p className="text-xs font-medium uppercase tracking-widest cinematic-accent-text mb-3">
                  Arsitektur &amp; Presisi
                </p>
                <p className="text-3xl xl:text-4xl font-medium tracking-[-0.025em] text-foreground leading-[1.15] mb-4">
                  Dirancang ringan, terukur, dan siap dipakai di lingkungan produksi.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {personalInfo.subBio}
                </p>
              </div>
            </m.div>

            {/* Beat 3: Key real proof metrics spotlight before entering #tentang */}
            <m.div
              style={{ opacity: beat3Opacity, y: beat3Y }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="text-center max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-widest cinematic-accent-text mb-3">
                  Rekam Jejak Nyata
                </p>
                <p className="text-5xl xl:text-6xl font-medium tracking-[-0.03em] text-foreground mb-5 tabular-nums">
                  {projects.length} Proyek · {certifications.length} Sertifikat
                </p>
                <p className="text-sm text-muted-foreground">
                  {education.degree} · {education.institution} ({education.period})
                </p>
              </div>
            </m.div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile: clean non-sticky cinematic hero (zero scroll trap) */}
      <div className="lg:hidden pt-6 pb-14 sm:pt-12 sm:pb-20">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground mb-3">
          <span className="font-medium cinematic-accent-text">{personalInfo.role}</span>
          <span aria-hidden="true" className="text-foreground/25">/</span>
          <span>{personalInfo.status}</span>
        </div>
        <CinematicRevealText
          as="h1"
          immediate
          text={HERO_HEADLINE}
          className="text-[clamp(1.85rem,6vw,2.75rem)] font-medium tracking-[-0.03em] text-foreground leading-[1.1] mb-4"
        />
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mb-6">
          Halo, saya <span className="font-medium text-foreground">{personalInfo.name}</span>.
          Mahasiswa {education.degree.replace("S1 ", "")} di {education.institution}.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("proyek");
            }}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 rounded-full bg-foreground text-background text-sm font-medium"
          >
            <span>Lihat Proyek</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("kontak");
            }}
            className="min-h-[44px] inline-flex items-center justify-center px-5 rounded-full border border-foreground/20 bg-card/70 text-foreground text-sm font-medium"
          >
            <span>Hubungi Saya</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  const [enableTilt, setEnableTilt] = useState(false);
  const activeStyle = usePortfolioStyle();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnableTilt(finePointer && !reducedMotion);
  }, []);

  const handleMouseMove = (e) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    x.set(0);
    y.set(0);
  };

  const githubSocial = personalInfo.socials.find((s) => s.id === "github");
  const linkedinSocial = personalInfo.socials.find((s) => s.id === "linkedin");

  if (activeStyle === "cinematic") {
    return (
      <CinematicHeroScrollytelling
        githubSocial={githubSocial}
        linkedinSocial={linkedinSocial}
      />
    );
  }

  return (
    <section
      id="beranda"
      className={
        activeStyle === "kinetic"
          ? "pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
          : "pt-5 pb-12 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
        <m.div
          className="md:col-span-7 flex flex-col items-start order-2 md:order-1"
          variants={staggerContainer(0.07, 0.04)}
          initial="hidden"
          animate="visible"
        >
          <m.div
            variants={fadeUpVariant}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground mb-3 sm:mb-4"
          >
            <span className="font-medium text-foreground">
              {personalInfo.role}
            </span>
            <span aria-hidden="true" className="text-foreground/20">/</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>{personalInfo.status}</span>
            </span>
          </m.div>

          {activeStyle === "kinetic" ? (
            <KineticTypewriterText
              key="kinetic-hero-h1"
              as="h1"
              text={HERO_HEADLINE}
              className="text-[clamp(2rem,5vw,3.45rem)] font-normal tracking-[-0.03em] text-foreground leading-[1.04] mb-5 sm:mb-6"
            />
          ) : (
            <m.h1
              key={`hero-h1-${activeStyle}`}
              initial={
                activeStyle === "neobrutalism"
                  ? { opacity: 0, x: -12, y: -6 }
                  : activeStyle === "nailong"
                  ? { opacity: 0, scale: 0.94, y: 12 }
                  : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={
                activeStyle === "nailong"
                  ? { type: "spring", stiffness: 300, damping: 18 }
                  : activeStyle === "neobrutalism"
                  ? { duration: 0.22, ease: "easeOut" }
                  : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              }
              className="text-[clamp(1.75rem,4.5vw,3rem)] font-semibold tracking-[-0.025em] text-foreground leading-[1.12] mb-4 sm:mb-5"
            >
              {HERO_HEADLINE}
            </m.h1>
          )}

          <m.p
            variants={fadeUpVariant}
            className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mb-6 sm:mb-8"
          >
            Halo, saya <span className="font-medium text-foreground">{personalInfo.name}</span>.
            Mahasiswa {education.degree.replace("S1 ", "")} di {education.institution} yang berfokus
            pada pengembangan web full-stack dan aplikasi mobile Android.
          </m.p>

          <m.div
            variants={fadeUpVariant}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-6 sm:mb-8 w-full sm:w-auto"
          >
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("proyek");
              }}
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all"
            >
              <span>Lihat Proyek</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("kontak");
              }}
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-5 rounded-xl border border-foreground/[0.1] bg-card/60 text-foreground text-sm font-medium hover:bg-foreground/[0.06] hover:border-foreground/20 active:scale-[0.98] transition-all"
            >
              <span>Hubungi Saya</span>
            </Link>

            <Link
              href="/cv"
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 rounded-xl border border-foreground/[0.1] bg-card/60 text-muted-foreground hover:text-foreground text-sm font-medium hover:bg-foreground/[0.06] hover:border-foreground/20 active:scale-[0.98] transition-all"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Lihat CV</span>
            </Link>
          </m.div>

          <m.div
            variants={fadeUpVariant}
            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-muted-foreground pt-4 border-t border-foreground/[0.07] w-full"
          >
            {githubSocial && (
              <a
                href={githubSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{githubSocial.name}</span>
              </a>
            )}
            {linkedinSocial && (
              <a
                href={linkedinSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{linkedinSocial.name}</span>
              </a>
            )}
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1.5 hover:text-foreground transition-colors max-w-full"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{personalInfo.contact.email}</span>
            </a>
          </m.div>
        </m.div>

        <m.div
          key={`hero-portrait-${activeStyle}`}
          className="md:col-span-5 flex justify-start md:justify-end order-1 md:order-2 w-full"
          initial={
            activeStyle === "kinetic"
              ? { opacity: 0, y: 92, scale: 0.94 }
              : activeStyle === "nailong"
              ? { opacity: 0, scale: 0.9, y: 16 }
              : activeStyle === "neobrutalism"
              ? { opacity: 0, x: 10, y: -10 }
              : { opacity: 0, scale: 0.97 }
          }
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          transition={
            activeStyle === "kinetic"
              ? { duration: 0.72, delay: 0.45, ease: [0.22, 1, 0.36, 1] }
              : activeStyle === "nailong"
              ? { type: "spring", stiffness: 280, damping: 17 }
              : activeStyle === "neobrutalism"
              ? { duration: 0.22, ease: "easeOut" }
              : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
          }
          style={enableTilt ? { perspective: 1000 } : undefined}
        >
          <m.div
            className="spatial-panel relative w-full md:max-w-[300px] rounded-2xl p-3 flex flex-row md:flex-col items-center md:items-stretch gap-3.5 md:gap-0"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={
              enableTilt
                ? {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
                : undefined
            }
          >
            <div
              className="relative w-20 h-24 sm:w-24 sm:h-28 md:w-full md:h-auto md:aspect-[4/5] rounded-xl overflow-hidden bg-secondary shrink-0"
              style={enableTilt ? { transform: "translateZ(20px)" } : undefined}
            >
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                fill
                className={`object-cover object-center transition-[filter] duration-500 ${
                  activeStyle === "kinetic" || activeStyle === "nailong"
                    ? ""
                    : "md:grayscale md:hover:grayscale-0"
                }`}
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 96px, 300px"
              />
            </div>

            <div
              className="flex-1 min-w-0 md:pt-3.5 md:px-1"
              style={enableTilt ? { transform: "translateZ(28px)" } : undefined}
            >
              <p className="font-semibold text-sm sm:text-base md:text-sm text-foreground tracking-tight truncate">
                {personalInfo.name}
              </p>
              <p className="text-xs text-muted-foreground mb-2.5">
                {personalInfo.role}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-2.5 border-t border-foreground/[0.07] text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{personalInfo.contact.location}</span>
                </span>
                <span className="truncate">{education.shortInstitution}</span>
              </div>
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
