import React from "react";
import {AbsoluteFill} from "remotion";
import {CANVAS, PILLAR_WIDTH, STAGE} from "./canvas";

/**
 * How far (px) the mirrored copy is pushed under the stage, so its blurred,
 * semi-transparent edge is hidden by the stage instead of showing as a seam.
 * Should be at least about 2x the pillar blur radius.
 */
const SEAM_BLEED = 40;

type StageProps = {
  /** Short content. Laid out in a STAGE.width x STAGE.height box. */
  children: React.ReactNode;
  /**
   * Optional cheaper content for the pillars (e.g. just the environment
   * backdrop). Without it, `children` is rendered again in each pillar.
   * Use this once 3D scenes are inside the stage, to avoid extra WebGL contexts.
   */
  pillar?: React.ReactNode;
  /** Color behind everything. */
  background?: string;
  /** Pillar blur radius in px (keep at or below SEAM_BLEED / 2). */
  pillarBlur?: number;
  /** Pillar darkening, 0 to 1. */
  pillarDim?: number;
};

type PillarProps = {
  side: "left" | "right";
  blur: number;
  dim: number;
  children: React.ReactNode;
};

/**
 * One pillar: a horizontally flipped copy of the stage, positioned so the
 * stage edge continues mirrored into the pillar, then blurred and dimmed.
 * The copy is shifted SEAM_BLEED px under the stage so no blur fade shows.
 */
const Pillar: React.FC<PillarProps> = ({side, blur, dim, children}) => {
  const containerLeft = side === "left" ? 0 : STAGE.x + STAGE.width;
  // Left: the copy's right edge (the stage's left edge, mirrored) sits
  // SEAM_BLEED px past the seam, hidden under the stage.
  // Right: the copy's left edge (the stage's right edge, mirrored) sits
  // SEAM_BLEED px before the seam, hidden under the stage.
  const copyLeft =
    side === "left" ? PILLAR_WIDTH + SEAM_BLEED - STAGE.width : -SEAM_BLEED;

  return (
    <div
      style={{
        position: "absolute",
        left: containerLeft,
        top: 0,
        width: PILLAR_WIDTH,
        height: CANVAS.height,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: copyLeft,
          top: 0,
          width: STAGE.width,
          height: STAGE.height,
          transform: "scaleX(-1)",
          filter: `blur(${blur}px)`,
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: `rgba(0, 0, 0, ${dim})`,
        }}
      />
    </div>
  );
};

export const Stage: React.FC<StageProps> = ({
  children,
  pillar,
  background = "#0b0b0b",
  pillarBlur = 18,
  pillarDim = 0.3,
}) => {
  const pillarContent = pillar ?? children;

  return (
    <AbsoluteFill style={{backgroundColor: background}}>
      <Pillar side="left" blur={pillarBlur} dim={pillarDim}>
        {pillarContent}
      </Pillar>
      <Pillar side="right" blur={pillarBlur} dim={pillarDim}>
        {pillarContent}
      </Pillar>
      <div
        style={{
          position: "absolute",
          left: STAGE.x,
          top: STAGE.y,
          width: STAGE.width,
          height: STAGE.height,
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
