import React from "react";
import { ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/animations";

const serviceScopes = [
  {
    index: "01",
    title: "Website Profil & Aplikasi Web",
    stack: "Next.js · React · Tailwind CSS",
    description:
      "Pengembangan website profil bisnis, katalog produk, dan aplikasi web responsif dengan optimasi SEO serta performa pemuatan cepat.",
    prompt: "Halo Sultan, saya tertarik berdiskusi mengenai pembuatan website / aplikasi web untuk kebutuhan berikut: ",
  },
  {
    index: "02",
    title: "Sistem Informasi & Dashboard",
    stack: "Laravel · Node.js · MySQL · Supabase · MongoDB",
    description:
      "Perancangan sistem manajemen operasional, admin panel, autentikasi berbasis peran, integrasi REST API, hingga payment gateway.",
    prompt: "Halo Sultan, saya ingin berdiskusi tentang pengembangan sistem informasi / dashboard dengan kebutuhan berikut: ",
  },
  {
    index: "03",
    title: "Aplikasi Mobile Android",
    stack: "Flutter · Java · Android Studio",
    description:
      "Pembuatan aplikasi Android native maupun lintas platform Flutter dengan antarmuka ramah pengguna serta integrasi API atau fitur AI.",
    prompt: "Halo Sultan, saya ingin berdiskusi terkait pengembangan aplikasi mobile Android untuk kebutuhan berikut: ",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Diskusi Kebutuhan",
    detail: "Memetakan tujuan utama, target pengguna, ruang lingkup fitur, dan prioritas pengerjaan.",
  },
  {
    step: "02",
    title: "Struktur & Arsitektur",
    detail: "Menyusun alur layar, skema basis data, serta pemilihan stack yang paling sesuai.",
  },
  {
    step: "03",
    title: "Pengembangan & Uji",
    detail: "Implementasi bertahap dengan pemeriksaan responsivitas mobile, performa, dan fungsionalitas.",
  },
  {
    step: "04",
    title: "Deploy & Serah Terima",
    detail: "Peluncuran ke lingkungan produksi beserta repositori rapi dan panduan pengelolaan dasar.",
  },
];

export default function Services() {
  const handleSelectService = (prompt) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:prefill-contact", { detail: { message: prompt } })
    );
    const target = document.getElementById("kontak");
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -72, duration: 0.9, force: true });
      } else {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }
  };

  return (
    <section id="layanan" className="py-12 sm:py-20 lg:py-24 border-t border-foreground/[0.07]">
      <m.div
        className="max-w-5xl mx-auto"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <m.div variants={fadeUpVariant} className="mb-8 sm:mb-12">
          <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
            Layanan &amp; Kolaborasi
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Cakupan pengerjaan &amp; alur kerja
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">
            Terbuka untuk kerja sama proyek lepas maupun posisi tim pengembangan. Pilih bidang di bawah untuk langsung memulai diskusi di form kontak.
          </p>
        </m.div>

        {/* Service Scopes */}
        <div className="divide-y divide-foreground/[0.07] border-t border-b border-foreground/[0.07] mb-10 sm:mb-14">
          {serviceScopes.map((service) => (
            <m.div
              key={service.index}
              variants={fadeUpVariant}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
            >
              <div className="md:col-span-5">
                <div className="flex items-baseline gap-2.5 mb-1">
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {service.index}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground pl-6">
                  {service.stack}
                </p>
              </div>

              <div className="md:col-span-5">
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="md:col-span-2 flex md:justify-end">
                <button
                  type="button"
                  onClick={() => handleSelectService(service.prompt)}
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.1] bg-card/60 text-xs font-medium text-foreground hover:bg-foreground hover:text-background active:scale-[0.98] transition-all"
                >
                  <span>Diskusikan</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </m.div>
          ))}
        </div>

        {/* 4-Step Workflow */}
        <m.div variants={fadeUpVariant}>
          <div className="flex items-baseline justify-between gap-2 mb-6">
            <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground">
              Alur Pengerjaan Proyek
            </h3>
            <span className="text-xs tabular-nums text-muted-foreground">
              {workflowSteps.length} tahap utama
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="pt-4 border-t border-foreground/[0.08] flex flex-col gap-1.5"
              >
                <span className="text-xs font-medium tabular-nums text-muted-foreground">
                  {item.step}
                </span>
                <h4 className="text-sm font-semibold text-foreground tracking-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </m.div>
      </m.div>
    </section>
  );
}
