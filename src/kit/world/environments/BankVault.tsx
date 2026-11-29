import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {ENV, MONEY} from "../../theme";
import {CoinRain} from "../ambient/CoinRain";
import {Block, Cyl, Flat} from "../primitives";
import type {Vec3} from "../primitives";

const BOLTS: Vec3[] = Array.from({length: 10}, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return [Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0.4];
});

const SPOKES = [0, 1, 2];

/** Modern money environment: giant vault door, gold bars, coin stacks, falling coins. */
export const BankVault: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wheelSpin = (frame / fps) * 0.5;

  return (
    <>
      <Block size={[16, 0.2, 16]} position={[0, -0.1, 2]} color={ENV.tile} />
      <Block size={[16, 10, 0.4]} position={[0, 4, -5]} color={ENV.vault} />
      <Block size={[0.5, 10, 0.1]} position={[-2.85, 4, -4.75]} color="#3A5A47" />
      <Block size={[0.5, 10, 0.1]} position={[2.85, 4, -4.75]} color="#3A5A47" />

      {/* vault door */}
      <group position={[0, 2.5, -4.5]}>
        <Cyl radius={2.35} height={0.5} segments={16} color="#6E787B" rotation={[Math.PI / 2, 0, 0]} />
        <Cyl radius={2.05} height={0.6} segments={16} color="#A7B0B3" position={[0, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]} />
        <mesh position={[0, 0, 0.5]}>
          <torusGeometry args={[1.35, 0.1, 6, 16]} />
          <Flat color="#8E999C" />
        </mesh>
        {BOLTS.map((b) => (
          <Cyl
            key={`${b[0]}-${b[1]}`}
            radius={0.1}
            height={0.15}
            segments={6}
            color="#5B6568"
            position={b}
            rotation={[Math.PI / 2, 0, 0]}
          />
        ))}
        <group position={[0, 0, 0.6]} rotation={[0, 0, wheelSpin]}>
          <Cyl radius={0.28} height={0.2} segments={8} color={MONEY.gold} rotation={[Math.PI / 2, 0, 0]} />
          {SPOKES.map((i) => (
            <Block key={i} size={[1.5, 0.12, 0.12]} color={MONEY.gold} rotation={[0, 0, (i * Math.PI) / 3]} />
          ))}
        </group>
      </group>

      {/* gold bar pyramid */}
      <Block size={[0.8, 0.22, 0.4]} position={[-1.83, 0.11, -1.5]} color={MONEY.gold} />
      <Block size={[0.8, 0.22, 0.4]} position={[-0.97, 0.11, -1.5]} color={MONEY.gold} />
      <Block size={[0.8, 0.22, 0.4]} position={[-1.4, 0.33, -1.5]} color={MONEY.gold} />

      {/* coin stacks */}
      <Cyl radius={0.3} height={0.42} segments={10} color={MONEY.gold} position={[1.0, 0.21, -1.2]} />
      <Cyl radius={0.3} height={0.28} segments={10} color={MONEY.gold} position={[1.65, 0.14, -1.2]} />
      <Cyl radius={0.3} height={0.56} segments={10} color={MONEY.gold} position={[1.35, 0.28, -1.8]} />

      <CoinRain seed="vault" count={12} />
    </>
  );
};