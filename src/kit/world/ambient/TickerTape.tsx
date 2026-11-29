import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {MONEY} from "../../theme";
import {Block} from "../primitives";

export interface TickerTapeProps {
  y: number;
  z: number;
  length?: number;
  /** world units per second, positive = moves right */
  speed?: number;
  ticks?: number;
}

/** A paper band with teal (up) and red (down) ticks sliding along it. */
export const TickerTape: React.FC<TickerTapeProps> = ({y, z, length = 8, speed = 2.5, ticks = 16}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <>
      <Block size={[length, 0.14, 0.02]} position={[0, y, z]} color="#F4EEDC" />
      {Array.from({length: ticks}, (_, i) => {
        const x = (((i * length) / ticks + speed * t) % length) - length / 2;
        return (
          <Block
            key={i}
            size={[0.18, 0.08, 0.03]}
            position={[x, y, z + 0.015]}
            color={i % 2 === 0 ? MONEY.teal : MONEY.red}
          />
        );
      })}
    </>
  );
};