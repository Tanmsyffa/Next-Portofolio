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
    id: "neumorphism",
    label: "Neumorphism",
    subtitle: "Soft extruded 3D · Jakarta",
    keywords: "neumorphism soft ui emboss 3d pillow jakarta",
    swatchLight: "#c8d4e3",
    swatchDark: "#384152",
    wireDark: 0x94a3b8,
    wireLight: 0x475569,
    wireOpacityDark: 0.1,
    wireOpacityLight: 0.08,
  },
  {
    id: "bento",
    label: "Bento Grid",
    subtitle: "Modular asimetris · Outfit",
    keywords: "bento grid modular tile layout asimetris outfit",
    swatchLight: "#334155",
    swatchDark: "#cbd5e1",
    wireDark: 0xcbd5e1,
    wireLight: 0x334155,
    wireOpacityDark: 0.1,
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
