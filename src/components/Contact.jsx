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
    <section id="kontak" className="py-12 sm:py-20 lg:py-24 border-t border-border">
      <motion.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <motion.div variants={fadeUpVariant} className="mb-8 sm:mb-12">
          <p className="text-xs font-mono text-accent mb-2">
            04 / Kontak
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Hubungi saya secara langsung
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg leading-relaxed">
            Terbuka untuk peluang kerja freelance, magang, full-time, maupun diskusi proyek web dan Android.
          </p>
        </motion.div>

        {/* Architectural Hairline Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-border border border-border">
          {/* Direct Email Panel */}
          <motion.div
            variants={fadeUpVariant}
            onMouseMove={handleSpatialPointerMove}
            className="spatial-panel md:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-border">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-foreground">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{personalInfo.status}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </span>
              </div>

              <p className="text-xs font-mono text-muted-foreground mb-1.5">
                Email Langsung
              </p>
              <a
                href={`mailto:${email}`}
                className="text-lg sm:text-2xl font-bold text-foreground hover:text-accent transition-colors break-all block"
              >
                {email}
              </a>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-4 border-t border-border">
              <a
                href={`mailto:${email}`}
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 rounded-md bg-foreground text-background text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Buka Aplikasi Email</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopyEmail(email)}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 rounded-md border border-border bg-card/80 text-xs font-semibold text-foreground hover:bg-secondary active:scale-[0.98] transition-all"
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

          {/* Social Profile Rows */}
          <motion.div
            variants={fadeUpVariant}
            className="md:col-span-5 bg-card/75 flex flex-col"
          >
            <div className="px-5 sm:px-6 py-4 border-b border-border">
              <p className="text-xs font-mono text-muted-foreground">
                Profil &amp; Media Sosial
              </p>
            </div>

            <div className="flex-1 divide-y divide-border flex flex-col">
              {personalInfo.socials.map((social) => {
                const IconComponent = socialIconMap[social.id] || ArrowUpRight;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseMove={handleSpatialPointerMove}
                    className="spatial-panel flex-1 min-h-[64px] px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-foreground hover:bg-secondary/60 active:bg-secondary transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0 relative z-10">
                      <IconComponent
                        className="w-4 h-4 text-muted-foreground group-hover:text-accent shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {social.name}
                        </p>
                        <p className="text-xs font-mono text-muted-foreground truncate">
                          {social.username}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-muted-foreground group-hover:text-accent shrink-0 transition-colors relative z-10"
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
