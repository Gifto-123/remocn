import React from "react";
import {CHARACTER, STROKE} from "../theme";
import type {ExpressionSpec, MouthName} from "./expressions";

const EYE_Y = -4;

const Eye: React.FC<{
  cx: number;
  wide: boolean;
  blinking: boolean;
  px: number;
  py: number;
}> = ({cx, wide, blinking, px, py}) => {
  if (blinking) {
    return (
      <line
        x1={cx - 8}
        x2={cx + 8}
        y1={EYE_Y}
        y2={EYE_Y}
        stroke={CHARACTER.eye}
        strokeWidth={4}
        strokeLinecap="round"
      />
    );
  }
  if (wide) {
    return (
      <g>
        <circle cx={cx} cy={EYE_Y} r={13} fill={CHARACTER.head} stroke={CHARACTER.line} strokeWidth={STROKE.detail} />
        <circle cx={cx + px} cy={EYE_Y + py} r={5} fill={CHARACTER.eye} />
      </g>
    );
  }
  return <circle cx={cx + px} cy={EYE_Y + py} r={6} fill={CHARACTER.eye} />;
};

const Brow: React.FC<{cx: number; lift: number; tilt: number}> = ({cx, lift, tilt}) => {
  const y = -24 - lift;
  return (
    <line
      x1={cx - 12}
      x2={cx + 12}
      y1={y}
      y2={y}
      stroke={CHARACTER.line}
      strokeWidth={5}
      strokeLinecap="round"
      transform={`rotate(${tilt} ${cx} ${y})`}
    />
  );
};

const Mouth: React.FC<{name: MouthName}> = ({name}) => {
  switch (name) {
    case "smile":
      return <path d="M -16 18 Q 0 34 16 18" fill="none" stroke={CHARACTER.line} strokeWidth={5} strokeLinecap="round" />;
    case "smirk":
      return <path d="M -14 24 Q 4 32 17 15" fill="none" stroke={CHARACTER.line} strokeWidth={5} strokeLinecap="round" />;
    case "frown":
      return <path d="M -14 30 Q 0 16 14 30" fill="none" stroke={CHARACTER.line} strokeWidth={5} strokeLinecap="round" />;
    case "wavy":
      return <path d="M -16 24 Q -8 16 0 24 T 16 24" fill="none" stroke={CHARACTER.line} strokeWidth={5} strokeLinecap="round" />;
    case "o":
      return <ellipse cx={0} cy={26} rx={8} ry={11} fill={CHARACTER.eye} />;
    default:
      return <line x1={-14} x2={14} y1={24} y2={24} stroke={CHARACTER.line} strokeWidth={5} strokeLinecap="round" />;
  }
};

const Sweat: React.FC<{frame: number}> = ({frame}) => {
  const drift = (frame % 36) / 36;
  return (
    <g transform={`translate(44 ${-34 + drift * 30})`} opacity={1 - drift * 0.5}>
      <path
        d="M 0 -14 C 8 -2 9 4 0 8 C -9 4 -8 -2 0 -14 Z"
        fill="#7EC8E3"
        stroke={CHARACTER.line}
        strokeWidth={STROKE.detail}
      />
    </g>
  );
};

export interface FaceProps {
  spec: ExpressionSpec;
  /** -1 (left) to 1 (right) */
  lookAt: number;
  blinking: boolean;
  frame: number;
  fps: number;
  moustache: boolean;
}

/** Face in head-local coordinates (origin = head centre, radius 55). */
export const Face: React.FC<FaceProps> = ({spec, lookAt, blinking, frame, fps, moustache}) => {
  const roll = (frame / fps) * Math.PI * 2 * 0.9;
  const px = spec.eyeRoll ? Math.cos(roll) * 6 : lookAt * (spec.wideEyes ? 5 : 4);
  const py = spec.eyeRoll ? Math.sin(roll) * 6 : 0;

  return (
    <g>
      <Eye cx={-18} wide={spec.wideEyes} blinking={blinking} px={px} py={py} />
      <Eye cx={18} wide={spec.wideEyes} blinking={blinking} px={px} py={py} />
      {spec.browL !== null ? <Brow cx={-18} lift={spec.browL} tilt={spec.tiltL} /> : null}
      {spec.browR !== null ? <Brow cx={18} lift={spec.browR} tilt={spec.tiltR} /> : null}
      <Mouth name={spec.mouth} />
      {moustache ? (
        <path
          d="M 0 10 Q -10 2 -26 12 Q -14 18 0 12 Q 14 18 26 12 Q 10 2 0 10 Z"
          fill={CHARACTER.line}
        />
      ) : null}
      {spec.sweat ? <Sweat frame={frame} /> : null}
    </g>
  );
};