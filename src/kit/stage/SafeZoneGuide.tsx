import React from "react";
import {AbsoluteFill, getRemotionEnvironment} from "remotion";
import {CAPTION_BAND, SAFE, SHORTS_UI, STAGE} from "./canvas";

type Box = {x: number; y: number; width: number; height: number};

const box = (b: Box, color: string, fill: string): React.CSSProperties => ({
  position: "absolute",
  left: b.x,
  top: b.y,
  width: b.width,
  height: b.height,
  border: `2px dashed ${color}`,
  backgroundColor: fill,
  boxSizing: "border-box",
});

const label: React.CSSProperties = {
  position: "absolute",
  top: 4,
  left: 8,
  fontFamily: "sans-serif",
  fontSize: 22,
  color: "#ffffff",
};

/**
 * Studio-only overlay: stage box, safe zone, caption band and Shorts UI areas.
 * Never drawn in renders.
 */
export const SafeZoneGuide: React.FC<{show?: boolean}> = ({show = true}) => {
  const {isStudio} = getRemotionEnvironment();
  if (!show || !isStudio) {
    return null;
  }

  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <div style={box(STAGE, "#00e5ff", "transparent")}>
        <span style={label}>stage 920 x 1920</span>
      </div>
      <div
        style={box(
          {
            x: SAFE.left,
            y: SAFE.top,
            width: SAFE.right - SAFE.left,
            height: SAFE.bottom - SAFE.top,
          },
          "#00ff88",
          "transparent",
        )}
      >
        <span style={label}>safe zone</span>
      </div>
      <div
        style={box(
          {
            x: SAFE.left,
            y: CAPTION_BAND.top,
            width: SAFE.right - SAFE.left,
            height: CAPTION_BAND.bottom - CAPTION_BAND.top,
          },
          "#ffd400",
          "rgba(255, 212, 0, 0.12)",
        )}
      >
        <span style={label}>caption band</span>
      </div>
      <div style={box(SHORTS_UI.top, "#ff3b30", "rgba(255, 59, 48, 0.18)")}>
        <span style={label}>Shorts UI</span>
      </div>
      <div style={box(SHORTS_UI.bottom, "#ff3b30", "rgba(255, 59, 48, 0.18)")}>
        <span style={label}>Shorts UI</span>
      </div>
      <div style={box(SHORTS_UI.rightRail, "#ff3b30", "rgba(255, 59, 48, 0.18)")}>
        <span style={label}>UI</span>
      </div>
    </AbsoluteFill>
  );
};
