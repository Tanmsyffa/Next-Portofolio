export const STYLE_STORAGE_KEY = "portfolio-style";

export const PORTFOLIO_STYLES = [
  {
    id: "obsidian",
    label: "Obsidian",
    subtitle: "Monokrom spasial · Outfit",
    swatchLight: "#09090b",
    swatchDark: "#fafafa",
    wireDark: 0xffffff,
    wireLight: 0x09090b,
    wireOpacityDark: 0.08,
    wireOpacityLight: 0.06,
  },
  {
    id: "nailong",
    label: "Nailong 3D",
    subtitle: "Lucu & 3D Pet · Fredoka",
    swatchLight: "#f6c431",
    swatchDark: "#f7c948",
    wireDark: 0xf7c948,
    wireLight: 0xc27d0e,
    wireOpacityDark: 0.13,
    wireOpacityLight: 0.12,
  },
  {
    id: "editorial",
    label: "Editorial",
    subtitle: "Kertas hangat · Newsreader",
    swatchLight: "#575049",
    swatchDark: "#e6dac8",
    wireDark: 0xe6dac8,
    wireLight: 0x453b31,
    wireOpacityDark: 0.09,
    wireOpacityLight: 0.08,
  },
  {
    id: "blueprint",
    label: "Blueprint",
    subtitle: "Skematik teknis · IBM Plex",
    swatchLight: "#1d4b8f",
    swatchDark: "#7fb3ff",
    wireDark: 0x7fb3ff,
    wireLight: 0x1d4b8f,
    wireOpacityDark: 0.12,
    wireOpacityLight: 0.1,
  },
];

export const VALID_STYLE_IDS = new Set(PORTFOLIO_STYLES.map((s) => s.id));

export function getStyleMeta(id) {
  return PORTFOLIO_STYLES.find((s) => s.id === id) || PORTFOLIO_STYLES[0];
}

export function getCurrentStyle() {
  if (typeof document === "undefined") return "obsidian";
  const attr = document.documentElement.getAttribute("data-style");
  return VALID_STYLE_IDS.has(attr) ? attr : "obsidian";
}

export function applyPortfolioStyle(styleId) {
  const next = VALID_STYLE_IDS.has(styleId) ? styleId : "obsidian";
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
