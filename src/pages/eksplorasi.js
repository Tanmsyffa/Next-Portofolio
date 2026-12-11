import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  ArrowLeft,
  Network,
  CheckSquare,
  MessageSquare,
  Sliders,
  Terminal,
} from "lucide-react";
import { m } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectConstellation from "../components/ProjectConstellation";
import StackMatcher from "../components/StackMatcher";
import PortfolioAssistant from "../components/PortfolioAssistant";
import { personalInfo, projects } from "../data/portfolioData";
import { usePortfolioStyle } from "../lib/usePortfolioStyle";
import { CinematicRevealText, KineticMaskHeading } from "../components/StyleMotionText";

const TABS = [
  { id: "peta", label: "Peta Relasi", icon: Network },
  { id: "stack", label: "Stack Match", icon: CheckSquare },
  { id: "tanya", label: "Tanya Sultan", icon: MessageSquare },
];

export default function EksplorasiPage() {
  const router = useRouter();
  const activeStyle = usePortfolioStyle();
  const [activeTab, setActiveTab] = useState("peta");

  useEffect(() => {
    if (!router.isReady) return;
    const tab = router.query.tab;
    if (tab === "peta" || tab === "stack" || tab === "tanya") {
      setActiveTab(tab);
    }
  }, [router.isReady, router.query.tab]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    router.replace({ pathname: "/eksplorasi", query: { tab: tabId } }, undefined, {
      shallow: true,
    });
  };

  const pageTitle = `Lab Eksplorasi Interaktif - ${personalInfo.name}`;
  const pageDescription =
    `Eksplorasi interaktif peta relasi ${projects.length} proyek & teknologi, pencocokan stack untuk rekruter, tanya jawab berbasis data nyata, live 3D GLSL shader, dan mode CLI.`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={`${personalInfo.siteUrl}/eksplorasi`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${personalInfo.siteUrl}/eksplorasi`} />
        <meta property="og:image" content={`${personalInfo.siteUrl}/images/og/eksplorasi.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={`${personalInfo.siteUrl}/images/og/eksplorasi.jpg`} />
      </Head>

      <div className="min-h-screen flex flex-col text-foreground">
        <Header />

        <main
          id="konten-utama"
          tabIndex={-1}
          className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-24 focus:outline-none"
        >
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <Link
                href="/"
                className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("portfolio:open-shader-studio"))
                  }
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
                >
                  <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>3D Shader Studio</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("portfolio:open-cli"))
                  }
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 rounded-xl border border-foreground/[0.08] bg-card/60 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
                >
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mode CLI</span>
                </button>
              </div>
            </div>

            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-2">
              Lab Eksplorasi Interaktif
            </p>
            {activeStyle === "cinematic" ? (
              <CinematicRevealText
                key="cinematic-explore-h1"
                as="h1"
                immediate
                text="Telusuri proyek & stack secara visual"
                className="text-2xl sm:text-4xl font-medium tracking-tight text-foreground mb-2"
              />
            ) : activeStyle === "kinetic" ? (
              <KineticMaskHeading
                key="kinetic-explore-h1"
                as="h1"
                text="Telusuri proyek & stack secara visual"
                className="text-2xl sm:text-4xl tracking-tight text-foreground mb-2"
              />
            ) : (
              <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground mb-2">
                Telusuri proyek &amp; stack secara visual
              </h1>
            )}
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed mb-6">
              Seluruh alat eksplorasi di halaman ini terhubung langsung ke data asli {projects.length} proyek, keahlian, dan catatan teknis tanpa data fiktif.
            </p>

            <div
              role="tablist"
              aria-label="Pilih mode eksplorasi portofolio"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleTabChange(tab.id)}
                    className={`min-h-[44px] sm:min-h-[40px] px-4 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap border transition-all shrink-0 ${
                      isSelected
                        ? "bg-foreground text-background border-foreground"
                        : "bg-card/55 text-muted-foreground border-foreground/[0.08] hover:text-foreground hover:border-foreground/20 active:scale-[0.98]"
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <m.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="pt-2"
          >
            {activeTab === "peta" && <ProjectConstellation />}
            {activeTab === "stack" && <StackMatcher />}
            {activeTab === "tanya" && <PortfolioAssistant />}
          </m.div>
        </main>

        <Footer />
      </div>
    </>
  );
}
