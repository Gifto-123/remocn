import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {Block} from "../primitives";
import type {Vec3} from "../primitives";

export interface CalendarPagesProps {
  /** centre of the calendar */
  position: Vec3;
  pages?: number;
  /** frames between page flips */
  flipEvery?: number;
  flipFrames?: number;
  width?: number;
  height?: number;
}

/** Wall calendar whose top pages flip over one after another, then loop. */
export const CalendarPages: React.FC<CalendarPagesProps> = ({
  position,
  pages = 8,
  flipEvery = 24,
  flipFrames = 10,
  width = 1.2,
  height = 1.5,
}) => {
  const frame = useCurrentFrame();
  const f = frame % (pages * flipEvery);

  return (
    <group position={position}>
      <Block size={[width + 0.12, height + 0.12, 0.05]} position={[0, 0, -0.05]} color="#7A5A3C" />
      {Array.from({length: pages}, (_, i) => {
        const start = i * flipEvery;
        if (f >= start + flipFrames) {
          return null;
        }
        const angle = interpolate(f, [start, start + flipFrames], [0, -Math.PI], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const z = (pages - 1 - i) * 0.012;
        return (
          <group key={i} position={[0, height / 2, z]} rotation={[angle, 0, 0]}>
            <Block size={[width, height, 0.01]} position={[0, -height / 2, 0]} color="#F6F1E3" />
            <Block size={[width, 0.28, 0.012]} position={[0, -0.14, 0.002]} color="#555555" />
            <Block size={[0.5, 0.5, 0.012]} position={[0, -height / 2 - 0.1, 0.002]} color="#D8CFB8" />
          </group>
        );
      })}
    </group>
  );
};