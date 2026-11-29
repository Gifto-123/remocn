import React from "react";
import {random} from "remotion";
import {PassingCars} from "../ambient/PassingCars";
import {NewspaperSpin} from "../ambient/NewspaperSpin";
import {TickerTape} from "../ambient/TickerTape";
import {Block, Cyl} from "../primitives";

const COLUMNS = [-1.2, -0.4, 0.4, 1.2];

interface FlankProps {
  x: number;
  width: number;
  height: number;
  color: string;
}

/** Plain brick-toned building with a grid of windows, some lit. */
const Flank: React.FC<FlankProps> = ({x, width, height, color}) => {
  const rows = Math.max(1, Math.floor((height - 1) / 1.3));
  const cols = 2;
  return (
    <>
      <Block size={[width, height, 1.4]} position={[x, height / 2, -6.2]} color={color} />
      {Array.from({length: rows * cols}, (_, k) => {
        const r = Math.floor(k / cols);
        const c = k % cols;
        const lit = random(`win-${x}-${r}-${c}`) > 0.6;
        return (
          <Block
            key={k}
            size={[0.3, 0.4, 0.05]}
            position={[x - width / 4 + c * (width / 2), 1.2 + r * 1.3, -5.48]}
            color={lit ? "#F2D98B" : "#3E3426"}
          />
        );
      })}
    </>
  );
};

/** History environment: 1920s street with a stock exchange facade, traffic, ticker tape, a newspaper. */
export const Street1929: React.FC = () => {
  return (
    <>
      {/* ground: near sidewalk, road, far sidewalk */}
      <Block size={[16, 0.2, 12]} position={[0, -0.1, 5]} color="#9B8767" />
      <Block size={[16, 0.2, 3]} position={[0, -0.12, -2.5]} color="#5B5148" />
      <Block size={[16, 0.2, 3]} position={[0, -0.1, -5.5]} color="#9B8767" />

      {/* buildings */}
      <Flank x={-2.9} width={1.9} height={7} color="#A38662" />
      <Flank x={2.9} width={1.9} height={6} color="#8F7656" />

      {/* stock exchange */}
      <Block size={[3.4, 5.2, 1.2]} position={[0, 2.6, -6.2]} color="#C9B48A" />
      <Block size={[3.8, 0.35, 1.5]} position={[0, 5.35, -6.2]} color="#B59F74" />
      <Block size={[3.0, 0.3, 1.4]} position={[0, 5.7, -6.2]} color="#C9B48A" />
      <Block size={[2.2, 0.3, 1.3]} position={[0, 6.0, -6.2]} color="#B59F74" />
      <Block size={[3.2, 0.2, 0.8]} position={[0, 0.1, -5.3]} color="#E6DCC3" />
      {COLUMNS.map((x) => (
        <Cyl key={x} radius={0.18} height={3.6} segments={8} color="#E6DCC3" position={[x, 1.9, -5.5]} />
      ))}
      <Block size={[0.9, 1.6, 0.05]} position={[0, 1.0, -5.57]} color="#4B3B2A" />

      {/* street lamp */}
      <Cyl radius={0.06} height={3.4} segments={6} color="#2B2B2B" position={[-1.8, 1.7, -1.2]} />
      <Block size={[0.4, 0.2, 0.4]} position={[-1.8, 3.5, -1.2]} color="#F2D98B" />

      <TickerTape y={3.3} z={-3} />
      <PassingCars z={-2.5} />
      <NewspaperSpin from={[3.5, 6, -1]} to={[1.0, 3.4, -1]} startFrame={15} />
    </>
  );
};
