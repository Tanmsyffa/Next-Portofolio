import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight, MapPin, Github, Linkedin, Instagram } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const { email } = personalInfo.contact;

  return (
    <section id="kontak" className="py-12 sm:py-20 lg:py-24 border-t border-foreground/[0.07]">
      <motion.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <motion.div variants={fadeUpVariant} className="mb-8 sm:mb-12">
          <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
            Kontak
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Hubungi saya secara langsung
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg leading-relaxed">
            Terbuka untuk peluang kerja freelance, magang, full-time, maupun diskusi proyek web dan Android.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Direct Email Card */}
          <motion.div
            variants={fadeUpVariant}
            onMouseMove={handleSpatialPointerMove}
            className="spatial-panel md:col-span-7 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-foreground/[0.07]">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{personalInfo.status}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </span>
              </div>

              <p className="text-xs font-medium text-muted-foreground mb-1.5">
                Email Langsung
              </p>
              <a
                href={`mailto:${email}`}
                className="text-lg sm:text-2xl font-semibold tracking-tight text-foreground hover:opacity-75 transition-opacity break-all block"
              >
                {email}
              </a>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-4 border-t border-foreground/[0.07]">
              <a
                href={`mailto:${email}`}
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 rounded-xl bg-foreground text-background text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Buka Aplikasi Email</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopyEmail(email)}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 rounded-xl border border-foreground/[0.1] bg-card/70 text-xs font-medium text-foreground hover:bg-foreground/[0.06] active:scale-[0.98] transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-700 dark:text-emerald-400">Email Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Alamat email berhasil disalin ke papan klip." : ""}
              </span>
            </div>
          </motion.div>

          {/* Social Links Card */}
          <motion.div
            variants={fadeUpVariant}
            className="spatial-panel md:col-span-5 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="px-5 sm:px-6 py-4 border-b border-foreground/[0.07] relative z-10">
              <p className="text-xs font-medium text-muted-foreground">
                Profil &amp; Media Sosial
              </p>
            </div>

            <div className="flex-1 divide-y divide-foreground/[0.07] flex flex-col relative z-10">
              {personalInfo.socials.map((social) => {
                const IconComponent = socialIconMap[social.id] || ArrowUpRight;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[64px] px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-foreground hover:bg-foreground/[0.05] active:bg-foreground/[0.08] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <IconComponent
                        className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {social.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {social.username}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-muted-foreground group-hover:text-foreground shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
