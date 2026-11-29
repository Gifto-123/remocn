import type {CSSProperties} from "react";
import {labelFontFamily, captionFontFamily} from "./fonts";

/** Semantic money colours. Use these meanings consistently across the channel. */
export const MONEY = {
  /** money, wealth, prices */
  gold: "#F5B700",
  /** good, growth, wins, savings */
  teal: "#2A9D8F",
  /** loss, mistake, debt, warning */
  red: "#E63946",
  /** banks, credit, "the system" */
  purple: "#7B4BB7",
} as const;

/** Muted, warm, slightly desaturated environment colours. */
export const ENV = {
  tile: "#8C8F91",
  wood: "#8B5E3C",
  cave: "#6B4A33",
  grass: "#6A994E",
  vault: "#2F4A3A",
  sepia: "#B08D57",
  night: "#1E2433",
} as const;

/** Stick-figure colours. White heads on darker backgrounds for contrast. */
export const CHARACTER = {
  head: "#FFFFFF",
  line: "#111111",
  eye: "#111111",
} as const;

/** Stroke widths (px at 1080 wide). */
export const STROKE = {
  /** stick-figure body lines */
  body: 8,
  /** head outline */
  head: 6,
  /** props and diagrams */
  prop: 5,
  /** thin details */
  detail: 3,
} as const;

export const TEXT = {
  white: "#FFFFFF",
  black: "#000000",
} as const;

/** Soft verdict stamps for list shorts. */
export const VERDICT = {
  good: MONEY.teal,
  bad: MONEY.red,
} as const;

/**
 * Caption style: small white lowercase with black outline and shadow.
 * Positioning is handled by the captions layer (Phase 7).
 */
export const captionStyle: CSSProperties = {
  fontFamily: captionFontFamily,
  fontWeight: 600,
  fontSize: 58,
  lineHeight: 1.1,
  color: TEXT.white,
  textTransform: "lowercase",
  textAlign: "center",
  WebkitTextStroke: "10px #000000",
  paintOrder: "stroke fill",
  textShadow: "0 4px 0 rgba(0, 0, 0, 0.6)",
  letterSpacing: 0.5,
};

/** Pop-in label style (e.g. "RULE 3", "$5 / DAY", "1929"). */
export const labelStyle: CSSProperties = {
  fontFamily: labelFontFamily,
  fontWeight: 400,
  fontSize: 84,
  lineHeight: 1,
  color: TEXT.white,
  textTransform: "uppercase",
  textAlign: "center",
  WebkitTextStroke: "10px #000000",
  paintOrder: "stroke fill",
  letterSpacing: 1,
};

export const theme = {
  money: MONEY,
  env: ENV,
  character: CHARACTER,
  stroke: STROKE,
  text: TEXT,
  verdict: VERDICT,
  captionStyle,
  labelStyle,
} as const;
