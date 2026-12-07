import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowLeft } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { personalInfo } from "../data/portfolioData";
import { navigateToSection } from "../lib/sectionNav";
import { usePortfolioStyle } from "../lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "../components/StyleMotionText";

export default function Custom404() {
  const router = useRouter();
  const activeStyle = usePortfolioStyle();
  return (
    <>
      <Head>
        <title>{`404 - Halaman Tidak Ditemukan | ${personalInfo.name}`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <Header />
        <main
          id="konten-utama"
          tabIndex={-1}
          className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 flex items-center justify-center focus:outline-none"
        >
          <div className="spatial-panel rounded-2xl p-7 sm:p-10 max-w-lg w-full text-center">
            <div className="relative z-10">
              <p className="text-xs font-medium tabular-nums text-muted-foreground mb-2">
                Error 404
              </p>
              {activeStyle === "cinematic" ? (
                <CinematicRevealText
                  key="cinematic-404-h1"
                  as="h1"
                  immediate
                  text="Halaman tidak ditemukan"
                  className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-3"
                />
              ) : activeStyle === "kinetic" ? (
                <KineticMaskHeading
                  key="kinetic-404-h1"
                  as="h1"
                  text="Halaman tidak ditemukan"
                  className="text-2xl sm:text-3xl tracking-tight text-foreground mb-3"
                />
              ) : (
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
                  Halaman tidak ditemukan
                </h1>
              )}
              <p className="text-sm text-muted-foreground leading-relaxed mb-7">
                Tautan yang kamu buka tidak tersedia atau sudah dipindahkan. Kembali ke beranda untuk melihat profil dan daftar proyek.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
                <Link
                  href="/"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 rounded-xl bg-foreground text-background text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Kembali ke Beranda</span>
                </Link>
                <Link
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(router, "proyek");
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center px-5 rounded-xl border border-foreground/[0.1] bg-card/60 text-foreground text-sm font-medium hover:bg-foreground/[0.06] active:scale-[0.98] transition-all"
                >
                  <span>Lihat Proyek</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
