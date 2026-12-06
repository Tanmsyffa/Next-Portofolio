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

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const routeKey = router.asPath.split("#")[0].split("?")[0];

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
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <SmoothScroll>
            <div
              className={`${FONT_VARS} style-root font-sans min-h-screen bg-background text-foreground selection:bg-foreground/15 selection:text-foreground relative`}
            >
              <ThreeBackground />
              <CommandPalette />
              <ShaderStudio />
              <InteractiveCli />
              <NailongPet3D />
              <m.div
                key={routeKey}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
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
