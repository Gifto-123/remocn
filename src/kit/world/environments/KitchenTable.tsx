import React from "react";
import {ENV, MONEY} from "../../theme";
import {CalendarPages} from "../ambient/CalendarPages";
import {Block, Cyl} from "../primitives";
import type {Vec3} from "../primitives";

const LEGS: Vec3[] = [
  [-1.6, 0.5, -2.05],
  [1.6, 0.5, -2.05],
  [-1.6, 0.5, -0.75],
  [1.6, 0.5, -0.75],
];

/** Domestic environment: kitchen table with bills, receipt and calculator, flipping wall calendar. */
export const KitchenTable: React.FC = () => {
  return (
    <>
      <Block size={[16, 0.2, 16]} position={[0, -0.1, 2]} color={ENV.tile} />
      <Block size={[16, 10, 0.4]} position={[0, 4, -5]} color="#C8B89A" />

      {/* window */}
      <Block size={[1.9, 2.1, 0.1]} position={[1.25, 3.6, -4.75]} color="#E9E1D0" />
      <Block size={[1.6, 1.8, 0.12]} position={[1.25, 3.6, -4.74]} color="#BFE3F0" />

      <CalendarPages position={[-1.5, 3.6, -4.7]} />

      {/* table */}
      <Block size={[3.6, 0.18, 1.7]} position={[0, 1.0, -1.4]} color={ENV.wood} />
      {LEGS.map((p) => (
        <Block key={`${p[0]}-${p[2]}`} size={[0.18, 1.0, 0.18]} position={p} color="#6F4A2F" />
      ))}

      {/* bills, receipt, calculator, coins */}
      <Block size={[0.9, 0.08, 0.45]} position={[-0.9, 1.13, -1.4]} rotation={[0, 0.2, 0]} color="#9CCB7E" />
      <Block size={[0.9, 0.08, 0.45]} position={[-0.8, 1.21, -1.35]} rotation={[0, -0.15, 0]} color="#8FBF6F" />
      <Block size={[0.4, 0.9, 0.02]} position={[1.0, 1.55, -1.7]} rotation={[0, 0, 0.1]} color="#F4F1E8" />
      <Block size={[0.5, 0.1, 0.7]} position={[0.3, 1.14, -1.2]} color="#333333" />
      <Cyl radius={0.2} height={0.2} segments={10} color={MONEY.gold} position={[-0.2, 1.19, -1.1]} />

      {/* pendant lamp */}
      <Cyl radius={0.03} height={2} segments={6} color="#333333" position={[0, 5.0, -1.4]} />
      <Cyl radius={0.15} radiusBottom={0.7} height={0.5} segments={8} color="#E5C16C" position={[0, 3.95, -1.4]} />
    </>
  );
};