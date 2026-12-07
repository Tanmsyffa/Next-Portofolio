export const STYLE_STORAGE_KEY = "portfolio-style";
export const DEFAULT_STYLE_ID = "minimalism";

export const PORTFOLIO_STYLES = [
  {
    id: "minimalism",
    label: "Minimalism",
    subtitle: "Spasial bersih · Outfit",
    keywords: "minimalism minimal spasial default outfit",
    swatchLight: "#09090b",
    swatchDark: "#fafafa",
    wireDark: 0xffffff,
    wireLight: 0x09090b,
    wireOpacityDark: 0.08,
    wireOpacityLight: 0.06,
  },
  {
    id: "neobrutalism",
    label: "Neobrutalism",
    subtitle: "Border tebal & blok · IBM Plex",
    keywords: "neobrutalism brutalist tebal blok shadow kuning ibm plex",
    swatchLight: "#ffe600",
    swatchDark: "#ffe600",
    wireDark: 0xffe600,
    wireLight: 0x111111,
    wireOpacityDark: 0.24,
    wireOpacityLight: 0.2,
  },
  {
    id: "cinematic",
    label: "Cinematic 3D",
    subtitle: "Scrollytelling gelap & cyan · Outfit",
    keywords: "cinematic ori koji 3d scrollytelling gelap cyan dark showcase outfit",
    swatchLight: "#0369a1",
    swatchDark: "#38c7f4",
    wireDark: 0x38c7f4,
    wireLight: 0x0369a1,
    wireOpacityDark: 0.16,
    wireOpacityLight: 0.12,
  },
  {
    id: "kinetic",
    label: "Kinetic Studio",
    subtitle: "Stacking cards & editorial · Jakarta",
    keywords: "kinetic calumcc editorial stacking cards cream merah vermilion studio jakarta",
    swatchLight: "#cc2417",
    swatchDark: "#f04435",
    wireDark: 0xf04435,
    wireLight: 0x141414,
    wireOpacityDark: 0.12,
    wireOpacityLight: 0.08,
  },
  {
    id: "editorial",
    label: "Editorial",
    subtitle: "Majalah cetak serif · Newsreader",
    keywords: "editorial magazine cetak koran serif newsreader",
    swatchLight: "#575049",
    swatchDark: "#e6dac8",
    wireDark: 0xe6dac8,
    wireLight: 0x453b31,
    wireOpacityDark: 0.09,
    wireOpacityLight: 0.08,
  },
  {
    id: "nailong",
    label: "Nailong 3D",
    subtitle: "Claymorphism & Pet 3D · Fredoka",
    keywords: "nailong claymorphism clay 3d pet naga dino lucu fredoka",
    swatchLight: "#f6c428",
    swatchDark: "#f7c948",
    wireDark: 0xf7c948,
    wireLight: 0xc27d0e,
    wireOpacityDark: 0.13,
    wireOpacityLight: 0.12,
  },
];

export const VALID_STYLE_IDS = new Set(PORTFOLIO_STYLES.map((s) => s.id));

export function getStyleMeta(id) {
  return PORTFOLIO_STYLES.find((s) => s.id === id) || PORTFOLIO_STYLES[0];
}

export function getCurrentStyle() {
  if (typeof document === "undefined") return DEFAULT_STYLE_ID;
  const attr = document.documentElement.getAttribute("data-style");
  return VALID_STYLE_IDS.has(attr) ? attr : DEFAULT_STYLE_ID;
}

export function applyPortfolioStyle(styleId) {
  const next = VALID_STYLE_IDS.has(styleId) ? styleId : DEFAULT_STYLE_ID;
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-style", next);
  }
  try {
    localStorage.setItem(STYLE_STORAGE_KEY, next);
  } catch {
    // Ignore storage failures in private browsing modes.
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio:style-change", { detail: { style: next } }));
  }
  return next;
}
