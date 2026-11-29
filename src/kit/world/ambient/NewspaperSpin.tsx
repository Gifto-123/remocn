import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {Block} from "../primitives";
import type {Vec3} from "../primitives";

export interface NewspaperSpinProps {
  from: Vec3;
  to: Vec3;
  startFrame?: number;
  durationFrames?: number;
  turns?: number;
}

/** A newspaper spinning in from far away, growing as it lands. Hidden before startFrame. */
export const NewspaperSpin: React.FC<NewspaperSpinProps> = ({
  from,
  to,
  startFrame = 0,
  durationFrames = 24,
  turns = 3,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) {
    return null;
  }

  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const position: Vec3 = [
    from[0] + (to[0] - from[0]) * p,
    from[1] + (to[1] - from[1]) * p,
    from[2] + (to[2] - from[2]) * p,
  ];
  const scale = Math.max(p, 0.001);

  return (
    <group position={position} rotation={[0, 0, (1 - p) * turns * Math.PI * 2]} scale={[scale, scale, scale]}>
      <Block size={[1.5, 1.1, 0.03]} color="#E8E0CC" />
      <Block size={[1.2, 0.22, 0.035]} position={[0, 0.3, 0]} color="#2B2B2B" />
      <Block size={[1.2, 0.05, 0.035]} position={[0, 0.05, 0]} color="#6B6558" />
      <Block size={[1.2, 0.05, 0.035]} position={[0, -0.1, 0]} color="#6B6558" />
      <Block size={[0.45, 0.3, 0.035]} position={[-0.38, -0.3, 0]} color="#B8AE96" />
      <Block size={[0.55, 0.05, 0.035]} position={[0.32, -0.25, 0]} color="#6B6558" />
    </group>
  );
};