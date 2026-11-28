import React from "react";
import {useVideoConfig} from "remotion";
import {WhiteboardCamera, type CameraKeyframe} from "./WhiteboardCamera";

export type CameraPushProps = {
  /** Zoom at the start. Default 1. */
  from?: number;
  /** Zoom at the end. Default 1.15 (push in); <from pulls out. */
  to?: number;
  /** Beat-local frame the push starts. Default 0. */
  delay?: number;
  /** Frames the push takes. Default 60. */
  duration?: number;
  /** Focus point in canvas px. Default the canvas centre. */
  x?: number;
  y?: number;
  children: React.ReactNode;
};

/** Keyframes for a straight push-in on one focus point. */
export const cameraPushKeyframes = (
  x: number,
  y: number,
  from: number,
  to: number,
  delay: number,
  duration: number,
): CameraKeyframe[] => [
  {frame: 0, x, y, zoom: from},
  {frame: delay, x, y, zoom: to, glide: Math.max(1, duration)},
];

/**
 * Slow push (or pull) on a focus point: motion verb "push". Thin wrapper over
 * WhiteboardCamera with a transparent board, so it sits on any background.
 * Keep the hand outside if it must not scale.
 */
export const CameraPush: React.FC<CameraPushProps> = ({
  from = 1,
  to = 1.15,
  delay = 0,
  duration = 60,
  x,
  y,
  children,
}) => {
  const {width, height} = useVideoConfig();
  return (
    <WhiteboardCamera
      backgroundColor="transparent"
      keyframes={cameraPushKeyframes(x ?? width / 2, y ?? height / 2, from, to, delay, duration)}
    >
      {children}
    </WhiteboardCamera>
  );
};
