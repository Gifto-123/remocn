import React from "react";
import {random, useCurrentFrame, useVideoConfig} from "remotion";
import {MONEY} from "../../theme";
import {Cyl} from "../primitives";

export interface CoinRainProps {
  count?: number;
  seed?: string;
  xRange?: [number, number];
  zRange?: [number, number];
  top?: number;
  bottom?: number;
  /** fall speed in world units per second */
  speed?: number;
}

/** Coins falling and spinning in a loop. Positions come from random(seed), not Math.random. */
export const CoinRain: React.FC<CoinRainProps> = ({
  count = 12,
  seed = "coins",
  xRange = [-1.6, 1.6],
  zRange = [-1, 1],
  top = 7,
  bottom = 0,
  speed = 3,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const range = top - bottom;

  return (
    <>
      {Array.from({length: count}, (_, i) => {
        const x = xRange[0] + random(`${seed}-x-${i}`) * (xRange[1] - xRange[0]);
        const z = zRange[0] + random(`${seed}-z-${i}`) * (zRange[1] - zRange[0]);
        const phase = random(`${seed}-p-${i}`) * range;
        const y = top - ((phase + speed * t) % range);
        return (
          <group key={i} position={[x, y, z]} rotation={[0, t * 4 + i, 0]}>
            <Cyl radius={0.22} height={0.05} segments={10} color={MONEY.gold} rotation={[Math.PI / 2, 0, 0]} />
          </group>
        );
      })}
    </>
  );
};