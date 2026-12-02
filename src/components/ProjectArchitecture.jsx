import React, { useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function ProjectArchitecture({ nodes }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!nodes || nodes.length === 0) return null;

  const activeNode = nodes[activeIndex] || nodes[0];

  return (
    <div className="mb-7 pt-6 border-t border-foreground/[0.07]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 className="text-sm font-semibold text-foreground tracking-tight">
          Alur Arsitektur Sistem
        </h2>
        <span className="text-xs text-muted-foreground">
          Klik tiap tahap untuk melihat perannya
        </span>
      </div>

      {/* Connected Node Flow */}
      <div
        role="group"
        aria-label="Tahapan arsitektur sistem"
        className="flex flex-col md:flex-row md:items-stretch gap-2 mb-4"
      >
        {nodes.map((node, idx) => {
          const isActive = idx === activeIndex;
          return (
            <React.Fragment key={node.step}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`flex-1 min-h-[56px] p-3.5 rounded-xl border text-left transition-all ${
                  isActive
                    ? "bg-foreground text-background border-foreground"
                    : "bg-foreground/[0.03] text-foreground border-foreground/[0.08] hover:border-foreground/20 hover:bg-foreground/[0.06]"
                }`}
              >
                <span
                  className={`block text-[11px] font-medium tabular-nums mb-0.5 ${
                    isActive ? "text-background/70" : "text-muted-foreground"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} · {node.layer}
                </span>
                <span className="block text-xs sm:text-sm font-semibold leading-snug">
                  {node.step}
                </span>
              </button>

              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center text-muted-foreground/60 shrink-0 py-0.5 md:py-0"
                >
                  <ArrowDown className="w-3.5 h-3.5 md:hidden" />
                  <ArrowRight className="w-3.5 h-3.5 hidden md:block" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Layer Technical Detail */}
      <div
        aria-live="polite"
        className="rounded-xl border border-foreground/[0.08] bg-foreground/[0.03] p-4"
      >
        <p className="text-xs font-medium text-foreground mb-1">
          {String(activeIndex + 1).padStart(2, "0")} · {activeNode.step}{" "}
          <span className="text-muted-foreground font-normal">({activeNode.layer})</span>
        </p>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
