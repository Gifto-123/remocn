import React, {type CSSProperties, type ReactNode} from "react";
import {AbsoluteFill} from "remotion";

export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** The focused content area; the remaining width becomes mirrored side pillars. */
export const STAGE = {
  width: 900,
  height: CANVAS.height,
  left: (CANVAS.width - 900) / 2,
} as const;

export const SAFE_ZONES = {
  top: 150,
  right: 150,
  bottom: 300,
  captionsTop: 1480,
  captionsBottom: 1700,
} as const;

const PILLAR_WIDTH = STAGE.left;

const stageStyle: CSSProperties = {
  position: "absolute",
  left: STAGE.left,
  top: 0,
  width: STAGE.width,
  height: STAGE.height,
  overflow: "hidden",
};

const pillarStyle = (side: "left" | "right"): CSSProperties => ({
  position: "absolute",
  top: 0,
  [side]: 0,
  width: PILLAR_WIDTH,
  height: CANVAS.height,
  overflow: "hidden",
  backgroundColor: "#1f2b25",
});

const mirroredContentStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  width: STAGE.width,
  height: STAGE.height,
  filter: "blur(22px) saturate(1.15)",
  opacity: 0.82,
  transform: "scale(1.12) scaleX(-1)",
  transformOrigin: "center center",
};

export type StageProps = {
  children: ReactNode;
};

/**
 * Renders the focused stage and blurred mirrored copies into the side pillars.
 * The children are intentionally rendered three times so the pillars track the
 * scene without a custom render pass.
 */
export const Stage: React.FC<StageProps> = ({children}) => {
  return (
    <AbsoluteFill style={{backgroundColor: "#1f2b25"}}>
      <div style={pillarStyle("left")}>
        <div style={{...mirroredContentStyle, left: 0}}>{children}</div>
      </div>

      <div style={stageStyle}>{children}</div>

      <div style={pillarStyle("right")}>
        <div style={{...mirroredContentStyle, right: 0}}>{children}</div>
      </div>
    </AbsoluteFill>
  );
};

const guideLine = (style: CSSProperties): CSSProperties => ({
  position: "absolute",
  pointerEvents: "none",
  borderColor: "rgba(255, 255, 255, 0.6)",
  borderStyle: "dashed",
  borderWidth: 2,
  ...style,
});

/** Studio-only visual guide for keeping important content clear of Shorts UI. */
export const SafeZoneGuide: React.FC = () => {
  return (
    <AbsoluteFill style={{pointerEvents: "none", color: "rgba(255,255,255,0.8)"}}>
      <div
        style={guideLine({
          left: SAFE_ZONES.right,
          top: SAFE_ZONES.top,
          right: SAFE_ZONES.right,
          bottom: SAFE_ZONES.bottom,
        })}
      />
      <div
        style={guideLine({
          left: STAGE.left + 24,
          top: SAFE_ZONES.captionsTop,
          width: STAGE.width - 48,
          height: SAFE_ZONES.captionsBottom - SAFE_ZONES.captionsTop,
          borderColor: "rgba(255, 196, 0, 0.85)",
        })}
      />
      <div
        style={{
          position: "absolute",
          left: STAGE.left + 34,
          top: SAFE_ZONES.captionsTop + 12,
          fontFamily: "Arial, sans-serif",
          fontSize: 20,
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
      >
        safe zones / captions
      </div>
    </AbsoluteFill>
  );
};
