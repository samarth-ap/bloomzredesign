// Shared logo primitives — matches the real Bloomz brand mark
// Icon: sky-blue rounded square with white "b"
// Wordmark: dark-charcoal "bloomz"

import React from "react";

// Brand colours extracted from the official logo
export const BLOOMZ_BLUE     = "#44bee1";
export const BLOOMZ_CHARCOAL = "#383850";

// ─── Icon-only mark ──────────────────────────────────────────────────────────
export function LogoIcon({
  size      = 36,
  shadow    = false,
  className = "",
}: {
  size?:      number;
  shadow?:    boolean;
  className?: string;
}) {
  const radius   = Math.round(size * 0.22);
  const fontSize = Math.round(size * 0.55);

  return (
    <div
      className={className}
      style={{
        width:           size,
        height:          size,
        background:      BLOOMZ_BLUE,
        borderRadius:    radius,
        display:         "flex",
        alignItems:      "center",
        justifyContent:  "center",
        flexShrink:      0,
        boxShadow:       shadow ? `0 2px 10px rgba(68,190,225,0.35)` : "none",
      }}
    >
      <span
        style={{
          fontFamily:  "var(--font-quicksand), 'Varela Round', Arial, sans-serif",
          fontWeight:  800,
          fontSize:    fontSize,
          color:       "#ffffff",
          lineHeight:  1,
          userSelect:  "none",
        }}
      >
        b
      </span>
    </div>
  );
}

// ─── Full horizontal logo (icon + wordmark) ───────────────────────────────────
export function LogoFull({
  iconSize  = 36,
  shadow    = false,
  className = "",
}: {
  iconSize?:  number;
  shadow?:    boolean;
  className?: string;
}) {
  const gap      = Math.round(iconSize * 0.28);
  const textSize = Math.round(iconSize * 0.72);

  return (
    <div
      className={`flex items-center ${className}`}
      style={{ gap }}
    >
      <LogoIcon size={iconSize} shadow={shadow} />
      <span
        style={{
          fontFamily:     "var(--font-quicksand), 'Varela Round', Arial, sans-serif",
          fontWeight:     700,
          fontSize:       textSize,
          color:          BLOOMZ_CHARCOAL,
          letterSpacing:  "-0.01em",
          lineHeight:     1,
          userSelect:     "none",
        }}
      >
        bloomz
      </span>
    </div>
  );
}
