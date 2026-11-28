import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {EDITORIAL_FONTS, EDITORIAL_PALETTE as P, springPop} from "../core/theme";
import {SAFE, centerX, textW} from "./SceneKit";

export type ProgressChipProps = {
  /** Current step, 1-based. */
  index: number;
  total: number;
  /** Beat-local frame the chip pops in and fills. */
  delay?: number;
  /** Top of the chip. Default SAFE.top (200). */
  y?: number;
  /** ≥ 80 (text-size rule). */
  fontSize?: number;
};

/**
 * "2/5" pill for numbered lists. Pops in, the fill slides from the previous step to this one,
 * the numeral bumps. Put one on every list shot. Not a MarkerText, not a pen action.
 */
export const ProgressChip: React.FC<ProgressChipProps> = ({
  index,
  total,
  delay = 0,
  y = SAFE.top,
  fontSize = 80,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fs = Math.max(80, fontSize);
  const label = `${index}/${total}`;
  const padX = 44;
  const width = textW(label, fs) + padX * 2;
  const height = Math.round(fs * 1.4);
  if (y < SAFE.top) console.warn(`[ProgressChip] y ${y} < safe top ${SAFE.top}.`);

  const pop = springPop(frame, fps, delay, {damping: 13, stiffness: 200});
  const opacity = interpolate(frame - delay, [0, 6], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const fillT = interpolate(frame - (delay + 6), [0, 14], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const from = (index - 1) / total;
  const fill = from + (index / total - from) * fillT;
  const bump = 1 + 0.18 * Math.max(0, springPop(frame, fps, delay + 6, {damping: 8, stiffness: 260}) - 0.6) * (1 - fillT * 0.5);

  return (
    <div
      style={{
        position: "absolute",
        left: centerX(width),
        top: y,
        width,
        height,
        boxSizing: "border-box",
        borderRadius: height,
        border: `6px solid ${P.ink}`,
        background: P.paperCard,
        boxShadow: `0 8px 0 ${P.ink}`,
        overflow: "hidden",
        opacity,
        transform: `scale(${0.6 + 0.4 * pop})`,
        transformOrigin: "50% 50%",
      }}
    >
      <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: P.sage}} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: EDITORIAL_FONTS.head,
          fontWeight: 800,
          fontSize: fs,
          color: P.ink,
          transform: `scale(${bump})`,
        }}
      >
        {label}
      </div>
    </div>
  );
};
