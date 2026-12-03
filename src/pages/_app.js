import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import { ThemeProvider } from "next-themes";
import { Outfit } from "next/font/google";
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

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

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
              className={`${outfit.variable} font-sans min-h-screen bg-background text-foreground selection:bg-foreground/15 selection:text-foreground relative`}
            >
              <ThreeBackground />
              <CommandPalette />
              <ShaderStudio />
              <InteractiveCli />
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
