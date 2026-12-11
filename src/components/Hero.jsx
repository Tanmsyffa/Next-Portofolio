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
import ScrollMediaFrame from "@/components/ScrollMediaFrame";

const HERO_HEADLINE =
  "Membangun aplikasi web full-stack dan Android yang rapi untuk penggunaan nyata.";
const KINETIC_HEADLINE =
  "Saya merancang web dan Android untuk penggunaan nyata.";

function CinematicHeroScrollytelling({ githubSocial, linkedinSocial }) {
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // 3 smooth Ori Koji narrative beats synced with both text AND media
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.28, 0.42], [1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0, 0.42], [0, -48]);
  const beat1PortraitY = useTransform(scrollYProgress, [0, 0.42], [0, -76]);
  const beat1ImageScale = useTransform(scrollYProgress, [0, 0.42], [1, 1.14]);
  const beat1PointerEvents = useTransform(scrollYProgress, (v) => (v > 0.36 ? "none" : "auto"));

  const beat2Opacity = useTransform(scrollYProgress, [0.28, 0.44, 0.68, 0.8], [0, 1, 1, 0]);
  const beat2Y = useTransform(scrollYProgress, [0.28, 0.46, 0.8], [44, 0, -36]);
  const beat2MediaScale = useTransform(scrollYProgress, [0.28, 0.56, 0.8], [1.14, 1.03, 1.0]);
  const beat2Slide2Opacity = useTransform(scrollYProgress, [0.46, 0.56], [0, 1]);
  const beat2Slide3Opacity = useTransform(scrollYProgress, [0.58, 0.68], [0, 1]);

  const beat3Opacity = useTransform(scrollYProgress, [0.7, 0.84, 1], [0, 1, 1]);
  const beat3Y = useTransform(scrollYProgress, [0.7, 0.86], [40, 0]);
  const beat3Scale = useTransform(scrollYProgress, [0.7, 0.9], [0.95, 1]);

  return (
    <section id="beranda" ref={stageRef} className="relative">
      {/* Desktop: true sticky 3-beat scrollytelling stage (Ori Koji rhythm) */}
      <div className="hidden lg:block min-h-[210vh] relative">
        <div className="sticky top-16 h-[calc(100dvh-4rem)] flex items-center">
          <div className="relative w-full h-full flex items-center">
            {/* Beat 1: Balanced 2-column Hero statement + Portrait Card */}
            <m.div
              style={{ opacity: beat1Opacity, y: beat1Y, pointerEvents: beat1PointerEvents }}
              className="cinematic-hero-beat absolute inset-0 grid grid-cols-12 gap-10 items-center"
            >
              <div className="cinematic-hero-copy col-span-7 flex flex-col justify-center">
                <div className="cinematic-hero-meta flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground mb-4">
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
                  className="cinematic-hero-title text-[clamp(2.25rem,4.1vw,3.35rem)] font-medium tracking-[-0.03em] text-foreground leading-[1.08] mb-5"
                />

                <p className="cinematic-hero-description text-base text-muted-foreground leading-relaxed max-w-xl mb-8">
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
                    className="min-h-[44px] inline-flex items-center justify-center px-6 rounded-full border border-foreground/20 bg-card/80 text-foreground text-sm font-medium hover:border-foreground/45 transition-all"
                  >
                    <span>Hubungi Saya</span>
                  </Link>
                  <Link
                    href="/cv"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 rounded-full border border-foreground/20 bg-card/80 text-muted-foreground hover:text-foreground text-sm font-medium transition-all"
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
              </div>

              <m.div style={{ y: beat1PortraitY }} className="cinematic-hero-portrait col-span-5 flex justify-end will-change-transform">
                <div className="spatial-panel w-full max-w-[300px] rounded-2xl p-3">
                  <div className="cinematic-portrait-image relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-secondary">
                    <m.div
                      style={{ scale: beat1ImageScale }}
                      className="relative w-full h-full will-change-transform"
                    >
                      <Image
                        src={personalInfo.profileImage}
                        alt={personalInfo.name}
                        fill
                        className="object-cover object-center grayscale hover:grayscale-0 transition-[filter] duration-500"
                        priority
                        fetchPriority="high"
                        sizes="300px"
                      />
                    </m.div>
                  </div>
                  <div className="pt-3.5 px-1">
                    <p className="font-semibold text-sm text-foreground tracking-tight truncate">
                      {personalInfo.name}
                    </p>
                    <p className="text-xs text-muted-foreground mb-2.5">{personalInfo.role}</p>
                    <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-foreground/[0.08] text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{personalInfo.contact.location}</span>
                      </span>
                      <span className="truncate">{education.shortInstitution}</span>
                    </div>
                  </div>
                </div>
              </m.div>
            </m.div>

            {/* Beat 2: Scroll-synced Media Showcase left + Narrative & Pillars right */}
            <m.div
              style={{ opacity: beat2Opacity, y: beat2Y }}
              className="absolute inset-0 grid grid-cols-12 gap-10 items-center pointer-events-none"
            >
              <div className="col-span-6">
                <div className="spatial-panel rounded-2xl p-3">
                  <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-secondary">
                    <m.div
                      style={{ scale: beat2MediaScale }}
                      className="relative w-full h-full will-change-transform"
                    >
                      <Image
                        src="/images/projects/sebakul.jpg"
                        alt="Pratinjau proyek SEBAKUL"
                        fill
                        className="object-cover object-top"
                        sizes="520px"
                      />
                      <m.div
                        style={{ opacity: beat2Slide2Opacity }}
                        className="absolute inset-0"
                      >
                        <Image
                          src="/images/projects/web-interior.jpg"
                          alt="Pratinjau proyek Griyacipta Interior"
                          fill
                          className="object-cover object-top"
                          sizes="520px"
                        />
                      </m.div>
                      <m.div
                        style={{ opacity: beat2Slide3Opacity }}
                        className="absolute inset-0"
                      >
                        <Image
                          src="/images/projects/senti-knn.jpg"
                          alt="Pratinjau proyek SentiKNN"
                          fill
                          className="object-cover object-top"
                          sizes="520px"
                        />
                      </m.div>
                    </m.div>
                  </div>
                  <div className="flex items-center justify-between pt-3 px-1 text-xs text-muted-foreground">
                    <span>Cuplikan Proyek Nyata</span>
                    <span className="cinematic-accent-text font-medium tabular-nums">01 · 02 · 03</span>
                  </div>
                </div>
              </div>

              <div className="col-span-6 pl-2">
                <p className="text-xs font-medium uppercase tracking-widest cinematic-accent-text mb-3">
                  Arsitektur &amp; Presisi
                </p>
                <p className="text-3xl xl:text-4xl font-medium tracking-[-0.025em] text-foreground leading-[1.15] mb-5">
                  Dirancang ringan, terukur, dan siap dipakai di lingkungan produksi.
                </p>
                <div className="space-y-2.5 border-t border-foreground/[0.1] pt-4">
                  {[
                    { num: "01", title: "Full-Stack Web", detail: "Next.js, React, Laravel & Node.js" },
                    { num: "02", title: "Mobile Android", detail: "Flutter lintas platform & Java" },
                    { num: "03", title: "Data & Integrasi AI", detail: "Supabase, MySQL, Whisper & Gemini" },
                  ].map((pillar) => (
                    <div key={pillar.num} className="flex items-baseline gap-3 text-xs sm:text-sm">
                      <span className="tabular-nums font-medium cinematic-accent-text shrink-0">
                        {pillar.num}
                      </span>
                      <span className="font-medium text-foreground shrink-0">{pillar.title}</span>
                      <span className="text-muted-foreground truncate">{pillar.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </m.div>

            {/* Beat 3: Clean 3-column hairline proof spotlight scaling smoothly on scroll */}
            <m.div
              style={{ opacity: beat3Opacity, y: beat3Y, scale: beat3Scale }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-transform"
            >
              <p className="text-xs font-medium uppercase tracking-widest cinematic-accent-text mb-3">
                Rekam Jejak Nyata
              </p>
              <p className="text-3xl xl:text-4xl font-medium tracking-[-0.03em] text-foreground mb-10 text-center max-w-2xl">
                Portofolio terverifikasi dari proyek web, sistem informasi, hingga Android.
              </p>
              <div className="w-full max-w-3xl grid grid-cols-3 gap-6 border-t border-b border-foreground/[0.12] py-7">
                <div className="text-center">
                  <p className="text-4xl xl:text-5xl font-medium tracking-tight text-foreground tabular-nums mb-1">
                    {projects.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Proyek Nyata</p>
                </div>
                <div className="text-center border-x border-foreground/[0.12] px-4">
                  <p className="text-4xl xl:text-5xl font-medium tracking-tight text-foreground tabular-nums mb-1">
                    {certifications.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Sertifikat Resmi</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl xl:text-5xl font-medium tracking-tight text-foreground tabular-nums mb-1">
                    2023+
                  </p>
                  <p className="text-xs text-muted-foreground">{education.shortInstitution}</p>
                </div>
              </div>
            </m.div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile: complete scroll-synced Cinematic story without sticky scroll traps */}
      <div className="lg:hidden pt-6 pb-14 sm:pt-12 sm:pb-20 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground mb-3">
              <span className="font-medium cinematic-accent-text">{personalInfo.role}</span>
              <span aria-hidden="true" className="text-foreground/25">/</span>
              <span>{personalInfo.status}</span>
            </div>
            <CinematicRevealText
              as="h1"
              immediate
              text={HERO_HEADLINE}
              className="text-[clamp(1.85rem,5.5vw,2.75rem)] font-medium tracking-[-0.03em] text-foreground leading-[1.1] mb-4"
            />
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mb-6">
              Halo, saya <span className="font-medium text-foreground">{personalInfo.name}</span>.
              Mahasiswa {education.degree.replace("S1 ", "")} di {education.institution} yang berfokus
              pada pengembangan web full-stack dan aplikasi mobile Android.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 mb-5">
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
                className="min-h-[44px] inline-flex items-center justify-center px-5 rounded-full border border-foreground/20 bg-card/80 text-foreground text-sm font-medium"
              >
                <span>Hubungi Saya</span>
              </Link>
              <Link
                href="/cv"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-full border border-foreground/20 bg-card/80 text-muted-foreground hover:text-foreground text-sm font-medium"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Lihat CV</span>
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
              {githubSocial && (
                <a href={githubSocial.url} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center gap-1.5 hover:text-foreground">
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{githubSocial.name}</span>
                </a>
              )}
              {linkedinSocial && (
                <a href={linkedinSocial.url} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center gap-1.5 hover:text-foreground">
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{linkedinSocial.name}</span>
                </a>
              )}
              <a href={`mailto:${personalInfo.contact.email}`} className="min-h-[44px] inline-flex items-center gap-1.5 hover:text-foreground">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="truncate">{personalInfo.contact.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2">
            <div className="spatial-panel rounded-2xl p-3 flex flex-row md:flex-col items-center md:items-stretch gap-3.5 md:gap-0">
              <ScrollMediaFrame
                activeStyle="cinematic"
                intensity={0.75}
                className="relative w-20 h-24 sm:w-24 sm:h-28 md:w-full md:h-auto md:aspect-[4/5] rounded-xl bg-secondary shrink-0"
              >
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  fill
                  className="object-cover object-center"
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 96px, 280px"
                />
              </ScrollMediaFrame>
              <div className="flex-1 min-w-0 md:pt-3.5 md:px-1">
                <p className="font-semibold text-sm text-foreground tracking-tight truncate">
                  {personalInfo.name}
                </p>
                <p className="text-xs text-muted-foreground mb-2">{personalInfo.role}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-foreground/[0.08] text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{personalInfo.contact.location}</span>
                  </span>
                  <span className="truncate">{education.shortInstitution}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Beat 2 + Beat 3: scroll-synced project media & proof metrics */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-6 border-t border-foreground/[0.08]">
          <div className="md:col-span-6 spatial-panel rounded-2xl p-3">
            <ScrollMediaFrame
              activeStyle="cinematic"
              intensity={0.9}
              className="relative w-full aspect-[16/10] rounded-xl bg-secondary"
            >
              <Image
                src="/images/projects/sebakul.jpg"
                alt="Pratinjau proyek SEBAKUL"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </ScrollMediaFrame>
          </div>
          <div className="md:col-span-6 space-y-4">
            <p className="text-xs font-medium uppercase tracking-widest cinematic-accent-text">
              Arsitektur &amp; Presisi
            </p>
            <CinematicRevealText
              as="p"
              text="Dirancang ringan, terukur, dan siap dipakai di lingkungan produksi."
              className="text-xl sm:text-2xl font-medium tracking-tight text-foreground leading-snug"
            />
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-foreground/[0.1] text-center">
              <div>
                <p className="text-2xl sm:text-3xl font-medium text-foreground tabular-nums">
                  {projects.length}
                </p>
                <p className="text-[11px] text-muted-foreground">Proyek</p>
              </div>
              <div className="border-x border-foreground/[0.1] px-2">
                <p className="text-2xl sm:text-3xl font-medium text-foreground tabular-nums">
                  {certifications.length}
                </p>
                <p className="text-[11px] text-muted-foreground">Sertifikat</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-medium text-foreground tabular-nums">
                  2023+
                </p>
                <p className="text-[11px] text-muted-foreground truncate">{education.shortInstitution}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StandardHero({ activeStyle, githubSocial, linkedinSocial }) {
  const [enableTilt, setEnableTilt] = useState(false);
  const [kineticMotion, setKineticMotion] = useState({ enabled: false, isMobile: false });
  const heroSectionRef = useRef(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const kineticCopyY = useTransform(
    heroScrollProgress,
    [0, 1],
    [0, kineticMotion.isMobile ? -12 : -24]
  );
  const kineticMediaY = useTransform(
    heroScrollProgress,
    [0, 1],
    [0, kineticMotion.isMobile ? -26 : -56]
  );
  const kineticMediaScale = useTransform(
    heroScrollProgress,
    [0, 1],
    [1, kineticMotion.isMobile ? 1.08 : 1.13]
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateScrollSync = () => {
      const fullMotion = ["cinematic", "kinetic", "nailong"].includes(activeStyle);
      setEnableTilt(finePointer && (fullMotion || !mqReduced.matches));
      setKineticMotion({
        enabled: fullMotion || !mqReduced.matches,
        isMobile: window.innerWidth < 1024,
      });
    };
    updateScrollSync();
    mqReduced.addEventListener?.("change", updateScrollSync);
    window.addEventListener("resize", updateScrollSync);
    return () => {
      mqReduced.removeEventListener?.("change", updateScrollSync);
      window.removeEventListener("resize", updateScrollSync);
    };
  }, [activeStyle]);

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

  const useKineticParallax = activeStyle === "kinetic" && kineticMotion.enabled;

  return (
    <section
      id="beranda"
      ref={heroSectionRef}
      className={`motion-hero motion-hero-${activeStyle} ${
        activeStyle === "kinetic"
          ? "pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
          : "pt-5 pb-12 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
        <m.div
          className={`hero-copy md:col-span-7 flex flex-col items-start order-2 md:order-1 ${activeStyle === "kinetic" ? "kinetic-hero-copy" : ""}`}
          variants={staggerContainer(0.07, 0.04)}
          initial="hidden"
          animate="visible"
          style={useKineticParallax ? { y: kineticCopyY } : undefined}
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
              text={KINETIC_HEADLINE}
              className="kinetic-hero-title text-[clamp(2rem,5vw,3.45rem)] font-normal tracking-[-0.03em] text-foreground leading-[1.04] mb-5 sm:mb-6"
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
          className={`hero-portrait md:col-span-5 flex justify-start md:justify-end order-1 md:order-2 w-full ${activeStyle === "kinetic" ? "kinetic-hero-portrait" : ""}`}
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
            style={useKineticParallax ? { y: kineticMediaY } : undefined}
            className="w-full md:max-w-[300px]"
          >
          <m.div
            className="spatial-panel relative w-full rounded-2xl p-3 flex flex-row md:flex-col items-center md:items-stretch gap-3.5 md:gap-0"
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
              <m.div
                style={useKineticParallax ? { scale: kineticMediaScale } : undefined}
                className="relative w-full h-full will-change-transform"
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
              </m.div>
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
        </m.div>
      </div>
    </section>
  );
}

export default function Hero() {
  const activeStyle = usePortfolioStyle();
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
    <StandardHero
      key={activeStyle}
      activeStyle={activeStyle}
      githubSocial={githubSocial}
      linkedinSocial={linkedinSocial}
    />
  );
}
