import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {EDITORIAL_PALETTE as P, progressBetween} from "../core/theme";

export type BlockColor = "sage" | "terracotta" | "slate" | "mustard";

/** Palette-only fills. Flat, no gradient or texture. */
export const BLOCK_COLORS: Record<BlockColor, string> = {
  sage: P.sage,
  terracotta: P.terracotta,
  slate: P.slate,
  mustard: P.mustard,
};

/** Readable text colour on each block (slate needs light text). */
export const blockTextColor = (color: BlockColor): string => (color === "slate" ? P.paperCard : P.ink);

export type ColorBlockProps = {
  color: BlockColor;
  /** Beat-local frame the block starts to appear. */
  delay?: number;
  /** Wipe frames. Default 10. */
  duration?: number;
  wipe?: "none" | "up" | "down" | "left" | "right" | "circle";
};

/**
 * Full-bleed flat colour block for emphasis or a section change. Render it FIRST in the beat
 * (behind everything). Exception to the cream-paper rule; backgrounds may bleed past the safe zone.
 */
export const ColorBlock: React.FC<ColorBlockProps> = ({color, delay = 0, duration = 10, wipe = "up"}) => {
  const frame = useCurrentFrame();
  const p = wipe === "none" ? (frame >= delay ? 1 : 0) : progressBetween(frame, delay, duration);
  const rest = (1 - p) * 100;
  const clip =
    wipe === "up"
      ? `inset(${rest}% 0 0 0)`
      : wipe === "down"
        ? `inset(0 0 ${rest}% 0)`
        : wipe === "left"
          ? `inset(0 0 0 ${rest}%)`
          : wipe === "right"
            ? `inset(0 ${rest}% 0 0)`
            : wipe === "circle"
              ? `circle(${p * 75}% at 50% 50%)`
              : undefined;
  if (p <= 0) return null;
  return <AbsoluteFill style={{background: BLOCK_COLORS[color], clipPath: clip}} />;
};
