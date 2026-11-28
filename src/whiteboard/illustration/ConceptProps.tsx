import React from "react";
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {EDITORIAL_FONTS, EDITORIAL_PALETTE as P, springPop} from "../core/theme";
import {INK} from "./DrawnProps";

/**
 * Animated concept primitives (visual type C). Flat fills, thick ink outline, code-drawn.
 * They MOVE by themselves (the beat's motion verb): `start` is the beat-local frame the motion
 * begins. Drop them in directly, or wrap in <Pop>. Size ≥ 720 makes them the hero.
 */

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/* ───────────────────────── DoublingCoins ───────────────────────── */

export type DoublingCoinsProps = {
  size: number;
  /** Beat-local frame of the first coin. */
  start?: number;
  /** Frames between doublings. Default 14. */
  step?: number;
  /** Number of doublings: 1 → 2 → 4 … Default 4 (16 coins). */
  doublings?: number;
};

/** Coins that double every `step` frames (verb: double). Grid fills from the centre out. */
export const DoublingCoins: React.FC<DoublingCoinsProps> = ({size, start = 0, step = 14, doublings = 4}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const total = 2 ** Math.max(1, Math.min(5, doublings));
  const cols = Math.ceil(Math.sqrt(total));
  const cell = 360 / cols;
  const r = cell * 0.43;
  const mid = (cols - 1) / 2;

  const cells = Array.from({length: cols * cols}, (_, k) => ({c: k % cols, row: Math.floor(k / cols)}))
    .sort(
      (a, b) =>
        Math.hypot(a.c - mid, a.row - mid) - Math.hypot(b.c - mid, b.row - mid) ||
        a.row - b.row ||
        a.c - b.c,
    )
    .slice(0, total);

  return (
    <svg width={size} height={size} viewBox="0 0 360 360">
      {cells.map((pos, i) => {
        const level = i === 0 ? 0 : Math.floor(Math.log2(i)) + 1;
        const first = level === 0 ? 0 : 2 ** (level - 1);
        const delay = start + level * step + (i - first) * 2;
        const pop = springPop(frame, fps, delay, {damping: 11, stiffness: 220});
        if (frame < delay) return null;
        const cx = (pos.c + 0.5) * cell;
        const cy = (pos.row + 0.5) * cell;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${pop})`}>
            <circle r={r} fill={P.mustard} strokeWidth={Math.max(3, r * 0.11)} {...INK} />
            <circle r={r * 0.7} fill="none" strokeWidth={Math.max(2, r * 0.05)} strokeDasharray="3 8" {...INK} />
            {r >= 30 ? (
              <text
                y={r * 0.36}
                textAnchor="middle"
                fontFamily={EDITORIAL_FONTS.head}
                fontWeight={800}
                fontSize={r * 1.05}
                fill={P.ink}
              >
                $
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

/* ───────────────────────── RunwayMeter ───────────────────────── */

export type RunwayMeterProps = {
  /** Rendered width in px; height = width × 200/360. */
  width: number;
  /** Beat-local frame the burn starts. */
  start?: number;
  /** Frames to burn from `from` to `to`. Default 60. */
  duration?: number;
  /** Start / end fuel level 0..1. Default 1 → 0.12. */
  from?: number;
  to?: number;
  segments?: number;
};

/** Cash runway as a fuel tube that burns down (verb: drain). Shakes red when nearly empty. */
export const RunwayMeter: React.FC<RunwayMeterProps> = ({
  width,
  start = 0,
  duration = 60,
  from = 1,
  to = 0.12,
  segments = 10,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame - start, [0, Math.max(1, duration)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const level = clamp(from + (to - from) * t, 0, 1);
  const low = level < 0.25;
  const color = level > 0.5 ? P.sage : level > 0.25 ? P.mustard : P.crimson;
  const shake = low && frame >= start ? Math.sin(frame * 2.1) * 4 : 0;
  const innerX = 34;
  const innerW = 292;
  const gap = 6;
  const segW = (innerW - gap * (segments - 1)) / segments;

  return (
    <svg width={width} height={(width * 200) / 360} viewBox="0 0 360 200">
      <g transform={`translate(${shake} 0)`}>
        <rect x={340} y={62} width={14} height={36} rx={6} fill={P.paperCard} strokeWidth={6} {...INK} />
        <rect x={20} y={30} width={320} height={100} rx={26} fill={P.paperCard} strokeWidth={8} {...INK} />
        {Array.from({length: segments}, (_, i) => {
          const o = clamp(level * segments - i, 0, 1);
          return o > 0 ? (
            <rect
              key={i}
              x={innerX + i * (segW + gap)}
              y={44}
              width={segW}
              height={72}
              rx={8}
              fill={color}
              opacity={o}
              strokeWidth={4}
              {...INK}
            />
          ) : null;
        })}
      </g>
      <path
        d="M20 170H340"
        fill="none"
        strokeWidth={7}
        strokeDasharray="26 22"
        strokeDashoffset={-frame * 3}
        {...INK}
      />
    </svg>
  );
};

/* ───────────────────────── Seesaw ───────────────────────── */

export type SeesawProps = {
  size: number;
  /** Beat-local frame the plank starts to tip. */
  start?: number;
  /** Left / right load 0..1. The heavier side drops. Default 0.25 vs 1. */
  left?: number;
  right?: number;
  leftColor?: string;
  rightColor?: string;
};

/** Plank that tips under unequal weights and swings to rest (verb: tip). 360x360 viewBox. */
export const Seesaw: React.FC<SeesawProps> = ({
  size,
  start = 0,
  left = 0.25,
  right = 1,
  leftColor = P.mustard,
  rightColor = P.slate,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const target = clamp((right - left) * 24, -24, 24);
  const s = spring({frame: Math.max(0, frame - start), fps, config: {damping: 7, stiffness: 90, mass: 0.9}});
  const angle = target * s;
  const pivotY = 262;
  const block = (w: number, x: number, color: string) => {
    const bw = 44 + 62 * clamp(w, 0, 1);
    const bh = 40 + 56 * clamp(w, 0, 1);
    return (
      <g>
        <rect x={x - bw / 2} y={pivotY - 9 - bh} width={bw} height={bh} rx={12} fill={color} strokeWidth={7} {...INK} />
        <circle cx={x} cy={pivotY - 9 - bh + 16} r={7} fill={P.paperCard} strokeWidth={4} {...INK} />
      </g>
    );
  };
  return (
    <svg width={size} height={size} viewBox="0 0 360 360">
      <ellipse cx={180} cy={332} rx={120} ry={11} fill={P.shadow} />
      <path d="M180 262L128 328H232Z" fill={P.sage} strokeWidth={8} {...INK} />
      <g transform={`rotate(${angle} 180 ${pivotY})`}>
        <rect x={20} y={pivotY - 9} width={320} height={18} rx={9} fill={P.terracotta} strokeWidth={7} {...INK} />
        {block(left, 78, leftColor)}
        {block(right, 282, rightColor)}
      </g>
      <circle cx={180} cy={pivotY} r={13} fill={P.paperCard} strokeWidth={7} {...INK} />
    </svg>
  );
};
