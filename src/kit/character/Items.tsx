import React from "react";
import {CHARACTER, MONEY, STROKE} from "../theme";
import type {Point} from "./skeleton";

export type HeldKind = "cash" | "card" | "phone" | "briefcase" | "bag";

/**
 * Item held in a hand. `angle` is the absolute angle of the forearm (0 = down).
 * Cash, card and phone follow the forearm; briefcase and bag always hang straight down.
 */
export const HandItem: React.FC<{kind: HeldKind; at: Point; angle: number}> = ({kind, at, angle}) => {
  const hangs = kind === "briefcase" || kind === "bag";
  const rotation = hangs ? 0 : -angle;

  return (
    <g
      transform={`translate(${at.x} ${at.y}) rotate(${rotation})`}
      stroke={CHARACTER.line}
      strokeWidth={STROKE.detail}
      strokeLinejoin="round"
    >
      {kind === "cash" ? (
        <>
          <rect x={-24} y={6} width={48} height={26} rx={3} fill="#9CCB7E" />
          <circle cx={0} cy={19} r={7} fill="none" />
        </>
      ) : null}
      {kind === "card" ? (
        <>
          <rect x={-18} y={6} width={36} height={24} rx={4} fill={MONEY.purple} />
          <rect x={-12} y={12} width={10} height={8} rx={2} fill={MONEY.gold} />
        </>
      ) : null}
      {kind === "phone" ? (
        <>
          <rect x={-10} y={4} width={20} height={34} rx={4} fill="#222222" />
          <rect x={-7} y={8} width={14} height={24} rx={2} fill="#9FD3E8" stroke="none" />
        </>
      ) : null}
      {kind === "briefcase" ? (
        <>
          <path d="M -12 14 L -12 8 Q -12 2 -6 2 L 6 2 Q 12 2 12 8 L 12 14" fill="none" />
          <rect x={-30} y={14} width={60} height={40} rx={5} fill="#7A4A2B" />
          <rect x={-5} y={28} width={10} height={8} rx={2} fill={MONEY.gold} />
        </>
      ) : null}
      {kind === "bag" ? (
        <>
          <path d="M -14 14 Q 0 -6 14 14" fill="none" />
          <path d="M -26 14 L 26 14 L 20 62 L -20 62 Z" fill={MONEY.purple} />
          <line x1={-22} x2={22} y1={30} y2={30} stroke={CHARACTER.head} />
        </>
      ) : null}
    </g>
  );
};

/** Pocket lining pulled out at a hand (pockets-out pose). */
export const PocketLining: React.FC<{at: Point}> = ({at}) => (
  <path
    transform={`translate(${at.x} ${at.y})`}
    d="M -11 0 L 11 0 L 11 22 Q 0 34 -11 22 Z"
    fill={CHARACTER.head}
    stroke={CHARACTER.line}
    strokeWidth={STROKE.detail}
    strokeLinejoin="round"
  />
);