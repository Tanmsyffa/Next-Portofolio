import React, { useState, useEffect } from "react";
import { m } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  MapPin,
  Clock,
  Send,
  Github,
  Linkedin,
  Instagram,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { fadeUpVariant, staggerContainer, handleSpatialPointerMove } from "@/lib/animations";
import { copyToClipboard } from "@/lib/clipboard";
import { usePortfolioStyle } from "@/lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "@/components/StyleMotionText";

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";

function formatJakartaTime() {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function Contact() {
  const activeStyle = usePortfolioStyle();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [jakartaTime, setJakartaTime] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setJakartaTime(formatJakartaTime());
    const interval = setInterval(() => {
      setJakartaTime(formatJakartaTime());
    }, 60000);

    const applyPrefill = (msg) => {
      if (typeof msg === "string" && msg.trim()) {
        setFormData((prev) => ({ ...prev, message: msg }));
        setErrors((prev) => ({ ...prev, message: undefined }));
      }
    };

    try {
      const pending = sessionStorage.getItem("portfolio:prefill-contact");
      if (pending) {
        applyPrefill(pending);
        sessionStorage.removeItem("portfolio:prefill-contact");
      }
    } catch {
      // Ignore storage failures in private browsing modes.
    }

    const onPrefill = (e) => {
      applyPrefill(e.detail?.message);
    };
    window.addEventListener("portfolio:prefill-contact", onPrefill);

    return () => {
      clearInterval(interval);
      window.removeEventListener("portfolio:prefill-contact", onPrefill);
    };
  }, []);

  const handleCopyEmail = async (text) => {
    await copyToClipboard(text);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Nama wajib diisi.";
    }
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Format email belum valid.";
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = "Tulis pesan minimal 10 karakter agar konteksnya jelas.";
    }
    return nextErrors;
  };

  const handleFieldChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState === "error" || submitState === "success") {
      setSubmitState("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const { email: targetEmail } = personalInfo.contact;
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    if (CONTACT_ENDPOINT) {
      setSubmitState("loading");
      setStatusMessage("Mengirim pesan...");
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(12000),
        });
        if (!res.ok) throw new Error("Request failed");
        setSubmitState("success");
        setStatusMessage("Pesan berhasil dikirim. Terima kasih telah menghubungi saya.");
        setFormData({ name: "", email: "", message: "" });
      } catch {
        setSubmitState("error");
        setStatusMessage(
          `Gagal mengirim pesan. Coba lagi atau kirim langsung ke ${targetEmail}.`
        );
      }
      return;
    }

    // Fallback when no external form endpoint is configured: open pre-filled email client draft.
    const subject = encodeURIComponent(`Pesan Portofolio dari ${payload.name}`);
    const body = encodeURIComponent(
      `Halo Sultan,\n\n${payload.message}\n\nDari: ${payload.name} (${payload.email})`
    );
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setSubmitState("success");
    setStatusMessage(
      "Draft pesan dibuka di aplikasi email. Jika aplikasi email tidak terbuka, salin alamat email di samping."
    );
  };

  const { email } = personalInfo.contact;

  return (
    <section id="kontak" className="py-12 sm:py-20 lg:py-24 border-t border-foreground/[0.07]">
      <m.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <m.div variants={fadeUpVariant} className="mb-8 sm:mb-12">
          <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
            Kontak
          </p>
          {activeStyle === "cinematic" ? (
            <CinematicRevealText
              key="cinematic-contact-h2"
              as="h2"
              text="Hubungi saya secara langsung"
              className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground"
            />
          ) : activeStyle === "kinetic" ? (
            <KineticMaskHeading
              key="kinetic-contact-h2"
              as="h2"
              text="Hubungi saya secara langsung"
              className="text-2xl sm:text-4xl tracking-tight text-foreground"
            />
          ) : (
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Hubungi saya secara langsung
            </h2>
          )}
          <p className="text-sm text-muted-foreground mt-2 max-w-lg leading-relaxed">
            Terbuka untuk peluang kerja freelance, magang, full-time, maupun diskusi proyek web dan Android.
          </p>
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          <m.div
            variants={fadeUpVariant}
            onMouseMove={handleSpatialPointerMove}
            className="spatial-panel lg:col-span-7 rounded-2xl p-5 sm:p-7"
          >
            <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-4">
              <div className="pb-3.5 border-b border-foreground/[0.07] flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground tracking-tight">
                  Kirim Pesan
                </h3>
                <span className="text-xs text-muted-foreground">
                  {CONTACT_ENDPOINT ? "Terkirim langsung" : "Via draft email"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleFieldChange("name")}
                    placeholder="Nama lengkap"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-foreground/45 dark:border-foreground/40 bg-background/60 text-base sm:text-sm text-foreground placeholder:text-muted-foreground hover:border-foreground/65 transition-colors"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="text-xs text-red-700 dark:text-red-400 mt-1.5"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-foreground mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleFieldChange("email")}
                    placeholder="email@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-foreground/45 dark:border-foreground/40 bg-background/60 text-base sm:text-sm text-foreground placeholder:text-muted-foreground hover:border-foreground/65 transition-colors"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="text-xs text-red-700 dark:text-red-400 mt-1.5"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-foreground mb-1.5"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={handleFieldChange("message")}
                  placeholder="Ceritakan singkat kebutuhan proyek, peran, atau jadwal diskusi..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-foreground/45 dark:border-foreground/40 bg-background/60 text-base sm:text-sm text-foreground placeholder:text-muted-foreground hover:border-foreground/65 transition-colors resize-y min-h-[112px]"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="text-xs text-red-700 dark:text-red-400 mt-1.5"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitState === "loading"}
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{submitState === "loading" ? "Mengirim..." : "Kirim Pesan"}</span>
                </button>

                {statusMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-xs leading-relaxed ${
                      submitState === "error"
                        ? "text-red-700 dark:text-red-400"
                        : "text-emerald-700 dark:text-emerald-400"
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </m.div>

          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <m.div
              variants={fadeUpVariant}
              onMouseMove={handleSpatialPointerMove}
              className="spatial-panel rounded-2xl p-5 sm:p-6"
            >
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-foreground/[0.07] text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-foreground">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{personalInfo.status}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{personalInfo.location}</span>
                  </span>
                  {jakartaTime && (
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{jakartaTime} WIB</span>
                    </span>
                  )}
                </div>

                <p className="text-xs font-medium text-muted-foreground mb-1">
                  Email Langsung
                </p>
                <a
                  href={`mailto:${email}`}
                  className="text-base sm:text-lg font-semibold tracking-tight text-foreground hover:opacity-75 transition-opacity break-all block mb-4"
                >
                  {email}
                </a>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${email}`}
                    className="min-h-[44px] sm:min-h-[38px] flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.1] bg-card/70 text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Buka Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(email)}
                    className="min-h-[44px] sm:min-h-[38px] flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.1] bg-card/70 text-xs font-medium text-foreground hover:bg-foreground/[0.06] transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-700 dark:text-emerald-400">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copiedEmail ? "Alamat email berhasil disalin." : ""}
                  </span>
                </div>
              </div>
            </m.div>

            <m.div
              variants={fadeUpVariant}
              className="spatial-panel rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="px-5 py-3.5 border-b border-foreground/[0.07] relative z-10">
                <p className="text-xs font-medium text-muted-foreground">
                  Profil &amp; Media Sosial
                </p>
              </div>

              <div className="divide-y divide-foreground/[0.07] flex flex-col relative z-10">
                {personalInfo.socials.map((social) => {
                  const IconComponent = socialIconMap[social.id] || ArrowUpRight;
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[58px] px-5 py-3.5 flex items-center justify-between gap-3 text-foreground hover:bg-foreground/[0.05] active:bg-foreground/[0.08] transition-colors group"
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
            </m.div>
          </div>
        </div>
      </m.div>
    </section>
  );
}
