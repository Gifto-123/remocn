import React from "react";
import {random, useCurrentFrame, useVideoConfig} from "remotion";
import {Block, Cyl} from "../primitives";
import type {Vec3} from "../primitives";

const CAR_COLORS = ["#8B6F47", "#4F6D7A", "#9C4A3C", "#3D5A45"];

const WHEELS: Vec3[] = [
  [-0.5, 0.18, 0.36],
  [0.5, 0.18, 0.36],
  [-0.5, 0.18, -0.36],
  [0.5, 0.18, -0.36],
];

const Car: React.FC<{color: string}> = ({color}) => (
  <>
    <Block size={[1.5, 0.4, 0.7]} position={[0, 0.4, 0]} color={color} />
    <Block size={[0.8, 0.34, 0.62]} position={[-0.1, 0.77, 0]} color="#E8DFC8" />
    {WHEELS.map((w) => (
      <Cyl
        key={`${w[0]}-${w[2]}`}
        radius={0.18}
        height={0.12}
        segments={8}
        color="#222222"
        position={w}
        rotation={[Math.PI / 2, 0, 0]}
      />
    ))}
  </>
);

export interface PassingCarsProps {
  /** lane depth */
  z: number;
  baseY?: number;
  count?: number;
  /** loop length in world units */
  range?: number;
  speed?: number;
  direction?: 1 | -1;
  seed?: string;
}

/** Low-poly cars looping across the screen. */
export const PassingCars: React.FC<PassingCarsProps> = ({
  z,
  baseY = 0,
  count = 3,
  range = 14,
  speed = 2.4,
  direction = 1,
  seed = "cars",
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <>
      {Array.from({length: count}, (_, i) => {
        const phase = ((i + random(`${seed}-${i}`) * 0.5) / count) * range;
        const x = direction * (((phase + speed * t) % range) - range / 2);
        return (
          <group key={i} position={[x, baseY, z]}>
            <Car color={CAR_COLORS[i % CAR_COLORS.length]} />
          </group>
        );
      })}
    </>
  );
};