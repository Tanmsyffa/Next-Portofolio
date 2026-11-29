import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight, MapPin, Github, Linkedin, Instagram } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer } from "@/lib/animations";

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
    <section id="kontak" className="py-16 sm:py-20 border-t border-border">
      <motion.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {/* Header */}
        <motion.div variants={fadeUpVariant} className="mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
            Kontak
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Hubungi saya secara langsung
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg">
            Terbuka untuk peluang kerja freelance, magang, full-time, maupun diskusi seputar proyek digital.
          </p>
        </motion.div>

        {/* Balanced 2-Column Bento: Email (7 cols) + Social Profiles (5 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Direct Email Card */}
          <motion.div
            variants={fadeUpVariant}
            className="md:col-span-7 rounded-xl border border-border bg-card p-6 sm:p-7 flex flex-col justify-between hover:border-foreground/20 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Email Langsung
                  </span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground">
                  <Mail className="w-4 h-4" />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary border border-border text-[11px] font-medium text-foreground">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {personalInfo.status}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono">
                  <MapPin className="w-3.5 h-3.5" />
                  {personalInfo.location}
                </span>
              </div>

              <p className="text-xs text-muted-foreground mb-1">Kirim pesan langsung ke:</p>
              <a
                href={`mailto:${email}`}
                className="text-lg sm:text-xl font-bold text-foreground hover:underline break-all block mb-6"
              >
                {email}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-4 border-t border-border">
              <a
                href={`mailto:${email}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Buka Aplikasi Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopyEmail(email)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-secondary transition-colors"
                title="Salin Alamat Email"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-500 font-semibold">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Social Links Card */}
          <motion.div
            variants={fadeUpVariant}
            className="md:col-span-5 rounded-xl border border-border bg-card p-6 sm:p-7 flex flex-col justify-between hover:border-foreground/20 transition-colors"
          >
            <div>
              <div className="mb-5 pb-3 border-b border-border">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Profil &amp; Media Sosial
                </p>
              </div>

              <div className="space-y-2.5">
                {personalInfo.socials.map((social) => {
                  const IconComponent = socialIconMap[social.id] || ArrowUpRight;
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/60 border border-border hover:bg-foreground hover:text-background text-foreground transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-md bg-background/80 group-hover:bg-background/20 flex items-center justify-center shrink-0 transition-colors">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{social.name}</p>
                          <p className="text-[11px] font-mono text-muted-foreground group-hover:text-background/80 truncate transition-colors">
                            {social.username}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-background shrink-0 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
