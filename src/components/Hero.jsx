import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail, Github, Linkedin, MapPin, Download } from "lucide-react";
import { personalInfo, education } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer } from "@/lib/animations";

export default function Hero() {
  const [enableTilt, setEnableTilt] = useState(false);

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

  return (
    <section id="beranda" className="pt-5 pb-12 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
        {/* Left Column: Core Narrative & Actions */}
        <motion.div
          className="md:col-span-7 flex flex-col items-start order-2 md:order-1"
          variants={staggerContainer(0.07, 0.04)}
          initial="hidden"
          animate="visible"
        >
          <motion.div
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
          </motion.div>

          <motion.h1
            variants={fadeUpVariant}
            className="text-[clamp(1.75rem,4.5vw,3rem)] font-semibold tracking-[-0.025em] text-foreground leading-[1.12] mb-4 sm:mb-5"
          >
            Membangun aplikasi web dan mobile yang fungsional, terstruktur, dan andal.
          </motion.h1>

          <motion.p
            variants={fadeUpVariant}
            className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mb-6 sm:mb-8"
          >
            Halo, saya <span className="font-medium text-foreground">{personalInfo.name}</span>.
            Mahasiswa {education.degree.replace("S1 ", "")} di {education.institution} yang berfokus
            pada pengembangan web full-stack dan aplikasi mobile Android.
          </motion.p>

          <motion.div
            variants={fadeUpVariant}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 mb-6 sm:mb-8 w-full sm:w-auto"
          >
            <Link
              href="#proyek"
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all"
            >
              <span>Lihat Proyek</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="#kontak"
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-5 rounded-xl border border-foreground/[0.1] bg-card/60 text-foreground text-sm font-medium hover:bg-foreground/[0.06] hover:border-foreground/20 active:scale-[0.98] transition-all"
            >
              <span>Hubungi Saya</span>
            </Link>

            {personalInfo.resumeUrl && (
              <a
                href={personalInfo.resumeUrl}
                download
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-xl border border-foreground/[0.1] bg-card/60 text-foreground text-sm font-medium hover:bg-foreground/[0.06] hover:border-foreground/20 active:scale-[0.98] transition-all"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Unduh CV</span>
              </a>
            )}
          </motion.div>

          <motion.div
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
          </motion.div>
        </motion.div>

        {/* Right Column: Spatial Portrait Card (compact horizontal on mobile, 3D tilt on desktop) */}
        <motion.div
          className="md:col-span-5 flex justify-start md:justify-end order-1 md:order-2 w-full"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={enableTilt ? { perspective: 1000 } : undefined}
        >
          <motion.div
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
                className="object-cover object-center md:grayscale md:hover:grayscale-0 transition-[filter] duration-500"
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
                <span>{education.shortInstitution}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
