import React from "react";
import {CHARACTER, MONEY, STROKE} from "../theme";
import type {HatName} from "./types";

/** Hats in head-local coordinates (origin = head centre, head top at y = -55). */
export const Hat: React.FC<{name: HatName}> = ({name}) => {
  switch (name) {
    case "topHat":
      return (
        <g stroke={CHARACTER.line} strokeWidth={STROKE.detail} strokeLinejoin="round">
          <rect x={-32} y={-132} width={64} height={80} fill="#1B1B1B" />
          <rect x={-32} y={-68} width={64} height={12} fill={MONEY.gold} />
          <rect x={-52} y={-58} width={104} height={10} rx={4} fill="#1B1B1B" />
        </g>
      );
    case "bowler":
      return (
        <g stroke={CHARACTER.line} strokeWidth={STROKE.detail} strokeLinejoin="round">
          <path d="M -38 -50 Q -40 -108 0 -108 Q 40 -108 38 -50 Z" fill="#3A2A22" />
          <path d="M -39 -62 L 39 -62 L 38.5 -52 L -38.5 -52 Z" fill="#111111" />
          <ellipse cx={0} cy={-50} rx={54} ry={8} fill="#3A2A22" />
        </g>
      );
    case "policeCap":
      return (
        <g stroke={CHARACTER.line} strokeWidth={STROKE.detail} strokeLinejoin="round">
          <path d="M -46 -48 L -40 -88 Q 0 -98 40 -88 L 46 -48 Z" fill="#243B6B" />
          <rect x={-48} y={-60} width={96} height={12} rx={4} fill="#111111" />
          <circle cx={0} cy={-76} r={7} fill={MONEY.gold} />
        </g>
      );
    case "backwardsCap":
      return (
        <g stroke={CHARACTER.line} strokeWidth={STROKE.detail} strokeLinejoin="round">
          <path d="M -49 -26 L -84 -20 L -82 -10 L -46 -14 Z" fill="#2D3A4A" />
          <path d="M -49 -26 Q -52 -86 0 -86 Q 52 -86 49 -26 Z" fill="#2D3A4A" />
          <circle cx={24} cy={-56} r={10} fill={MONEY.gold} />
          <circle cx={24} cy={-56} r={5} fill="none" stroke="#B88A00" />
        </g>
      );
    default:
      return null;
  }
};