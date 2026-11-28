import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {springPop} from "../core/theme";

export type PopProps = {
  /** Beat-local frame when the pop starts. */
  delay?: number;
  /** Start scale. Default 0.6. */
  from?: number;
  /** CSS transform-origin. Default "50% 50%". */
  origin?: string;
  damping?: number;
  stiffness?: number;
  /** Fade-in frames. Default 6. */
  fade?: number;
  /** Absolute position. Omit both to flow in place. */
  x?: number;
  y?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
};

/**
 * Spring scale-in wrapper: the child pops (overshoots, settles). Motion verb "pop".
 * Not a pen action; wrap anything, including a `Draw`-revealed prop, or use alone.
 */
export const Pop: React.FC<PopProps> = ({
  delay = 0,
  from = 0.6,
  origin = "50% 50%",
  damping = 12,
  stiffness = 190,
  fade = 6,
  x,
  y,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = springPop(frame, fps, delay, {damping, stiffness});
  const opacity = interpolate(frame - delay, [0, Math.max(1, fade)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const absolute = x !== undefined || y !== undefined;
  return (
    <div
      style={{
        ...(absolute ? {position: "absolute", left: x ?? 0, top: y ?? 0} : null),
        opacity,
        transform: `scale(${from + (1 - from) * p})`,
        transformOrigin: origin,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
