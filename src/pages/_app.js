import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import { ThemeProvider } from "next-themes";
import {
  Outfit,
  Fredoka,
  Plus_Jakarta_Sans,
  Newsreader,
  IBM_Plex_Sans,
} from "next/font/google";
import { LazyMotion, domAnimation, MotionConfig, m } from "framer-motion";
import SmoothScroll from "../components/SmoothScroll";
import CommandPalette from "../components/CommandPalette";
import { usePortfolioStyle } from "../lib/usePortfolioStyle";
import "../styles/globals.css";

const ThreeBackground = dynamic(() => import("../components/ThreeBackground"), {
  ssr: false,
});

const ShaderStudio = dynamic(() => import("../components/ShaderStudio"), {
  ssr: false,
});

const InteractiveCli = dynamic(() => import("../components/InteractiveCli"), {
  ssr: false,
});

const NailongPet3D = dynamic(() => import("../components/NailongPet3D"), {
  ssr: false,
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex",
  display: "swap",
});

const FONT_VARS = `${outfit.variable} ${fredoka.variable} ${plusJakarta.variable} ${newsreader.variable} ${ibmPlexSans.variable}`;
const FULL_MOTION_STYLES = new Set(["cinematic", "kinetic", "nailong"]);

function getPageTransition(styleId) {
  if (styleId === "cinematic") {
    return {
      initial: { opacity: 0, y: 18, scale: 0.99 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
    };
  }
  if (styleId === "kinetic") {
    return {
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
    };
  }
  if (styleId === "neobrutalism") {
    return {
      initial: { opacity: 0, x: -14 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.2, ease: "easeOut" },
    };
  }
  if (styleId === "nailong") {
    return {
      initial: { opacity: 0, y: 14, scale: 0.97 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { type: "spring", stiffness: 260, damping: 22 },
    };
  }
  if (styleId === "editorial") {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.36, ease: "easeOut" },
    };
  }
  return {
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  };
}

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const routeKey = router.asPath.split("#")[0].split("?")[0];
  const activeStyle = usePortfolioStyle();
  const [styleCurtainTick, setStyleCurtainTick] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const fullMotion = FULL_MOTION_STYLES.has(activeStyle);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onMq);

    const onStyleChange = (event) => {
      if (mq.matches && !FULL_MOTION_STYLES.has(event.detail?.style)) return;
      setStyleCurtainTick((n) => n + 1);
    };
    window.addEventListener("portfolio:style-change", onStyleChange);
    return () => {
      mq.removeEventListener?.("change", onMq);
      window.removeEventListener("portfolio:style-change", onStyleChange);
    };
  }, []);

  const pageAnim = getPageTransition(activeStyle);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta property="og:locale" content="id_ID" />
        <meta property="og:site_name" content="Sultan Tammam Musyaffa" />
      </Head>
              <MotionConfig reducedMotion={fullMotion ? "never" : "user"}>
        <LazyMotion features={domAnimation} strict>
          <SmoothScroll>
            <div
              className={`${FONT_VARS} style-root font-sans min-h-screen bg-background text-foreground selection:bg-foreground/15 selection:text-foreground relative transition-colors duration-300`}
            >
              <ThreeBackground />
              <CommandPalette />
              <ShaderStudio />
              <InteractiveCli />
              <NailongPet3D />
              {(fullMotion || !reducedMotion) &&
                (styleCurtainTick > 0 || activeStyle === "cinematic" || activeStyle === "kinetic") && (
                <m.div
                  key={`curtain-${routeKey}-${styleCurtainTick}`}
                  aria-hidden="true"
                  initial={
                    activeStyle === "kinetic"
                      ? { scaleY: 1, opacity: 0.92 }
                      : activeStyle === "cinematic"
                      ? { scaleY: 1, opacity: 0.95 }
                      : { opacity: 0.32, scaleY: 1 }
                  }
                  animate={{ scaleY: 0, opacity: 0 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className={`fixed inset-0 z-[90] pointer-events-none origin-top ${
                    activeStyle === "kinetic"
                      ? "bg-[#161618] border-b-4 border-[#cc2417]"
                      : "bg-background"
                  }`}
                />
              )}
              <m.div
                key={routeKey}
                initial={pageAnim.initial}
                animate={pageAnim.animate}
                transition={pageAnim.transition}
                className="relative z-10"
              >
                <Component {...pageProps} />
              </m.div>
            </div>
          </SmoothScroll>
        </LazyMotion>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default MyApp;
