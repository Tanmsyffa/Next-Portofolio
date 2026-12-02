import dynamic from "next/dynamic";
import { ThemeProvider } from "next-themes";
import { Outfit } from "next/font/google";
import SmoothScroll from "../components/SmoothScroll";
import CommandPalette from "../components/CommandPalette";
import "../styles/globals.css";

const ThreeBackground = dynamic(() => import("../components/ThreeBackground"), {
  ssr: false,
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      <SmoothScroll>
        <div
          className={`${outfit.variable} font-sans min-h-screen bg-background text-foreground selection:bg-foreground/15 selection:text-foreground relative`}
        >
          <ThreeBackground />
          <CommandPalette />
          <div className="relative z-10">
            <Component {...pageProps} />
          </div>
        </div>
      </SmoothScroll>
    </ThemeProvider>
  );
}

export default MyApp;
