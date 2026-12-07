import { useEffect, useState } from "react";
import { DEFAULT_STYLE_ID, getCurrentStyle } from "@/lib/stylesConfig";

export function usePortfolioStyle() {
  const [style, setStyle] = useState(DEFAULT_STYLE_ID);

  useEffect(() => {
    setStyle(getCurrentStyle());
    const onStyleChange = (e) => {
      if (e.detail?.style) {
        setStyle(e.detail.style);
      }
    };
    window.addEventListener("portfolio:style-change", onStyleChange);
    return () => window.removeEventListener("portfolio:style-change", onStyleChange);
  }, []);

  return style;
}
