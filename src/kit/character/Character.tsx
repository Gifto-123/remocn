import React from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {CHARACTER, MONEY, STROKE} from "../theme";
import {COSTUMES} from "./costumes";
import {EXPRESSIONS} from "./expressions";
import {Face} from "./Face";
import {Hat} from "./Hats";
import {HandItem, PocketLining} from "./Items";
import type {HeldKind} from "./Items";
import {isBlinking} from "./motion";
import {BASE_JOINTS, lerpJoints, POSES} from "./poses";
import {computeSkeleton, RIG} from "./skeleton";
import type {Point} from "./skeleton";
import type {Costume, ExpressionName, PoseName} from "./types";

export interface CharacterProps {
  /** position of the feet (full) or of the head-crop centre (crop = "head"), in composition px */
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  costume?: Costume;
  pose?: PoseName;
  expression?: ExpressionName;
  /** -1 (left) to 1 (right): eyes and head turn toward a target */
  lookAt?: number;
  /** squash/stretch value v: scaleX = 1 + v, scaleY = 1 - v (see squashStretch) */
  squash?: number;
  /** seeds the blink timing so characters do not blink in sync */
  seed?: string | number;
  /** frame at which the pose starts blending in from idle; omit for no blend */
  poseStart?: number;
  crop?: "full" | "head";
}

const POSE_SPRING = {damping: 16, stiffness: 140, mass: 0.6};

const Limb: React.FC<{pts: Point[]; color: string | null}> = ({pts, color}) => {
  const points = pts.map((p) => `${p.x},${p.y}`).join(" ");
  return (
    <>
      <polyline
        points={points}
        fill="none"
        stroke={CHARACTER.line}
        strokeWidth={color ? 16 : STROKE.body}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {color ? (
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
    </>
  );
};

const Hand: React.FC<{at: Point}> = ({at}) => (
  <circle cx={at.x} cy={at.y} r={7} fill={CHARACTER.head} stroke={CHARACTER.line} strokeWidth={STROKE.detail} />
);

const Foot: React.FC<{at: Point}> = ({at}) => (
  <line
    x1={at.x}
    y1={at.y}
    x2={at.x + RIG.footLen}
    y2={at.y}
    stroke={CHARACTER.line}
    strokeWidth={STROKE.body}
    strokeLinecap="round"
  />
);

export const Character: React.FC<CharacterProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  costume = COSTUMES.narrator,
  pose = "idle",
  expression = "neutral",
  lookAt = 0,
  squash = 0,
  seed = "stick",
  poseStart,
  crop = "full",
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const target = POSES[pose](frame, fps);
  const blend =
    poseStart === undefined
      ? 1
      : spring({frame: Math.max(0, frame - poseStart), fps, config: POSE_SPRING});
  const blended = lerpJoints(BASE_JOINTS, target, blend);

  const breathe = Math.sin((frame / fps) * Math.PI * 2 * 0.35) * 2.5;
  const joints = {
    ...blended,
    bodyY: blended.bodyY + breathe,
    headTilt: blended.headTilt + lookAt * 6,
  };
  const sk = computeSkeleton(joints);

  const sleeves = costume.outfit === "suit" ? costume.color : null;
  const absForearmL = joints.armLU + joints.armLL;
  const absForearmR = joints.armRU + joints.armRL;

  let leftItem: HeldKind | null = null;
  if (costume.accessory === "phone") {
    leftItem = "phone";
  } else if (costume.accessory === "briefcase") {
    leftItem = "briefcase";
  } else if (costume.accessory === "shoppingBag") {
    leftItem = "bag";
  }
  let rightItem: HeldKind | null = null;
  if (pose === "handOverCash") {
    rightItem = "cash";
  } else if (pose === "swipeCard") {
    rightItem = "card";
  }

  const anchor = crop === "head" ? {x: 200, y: 140} : {x: 200, y: 530};
  const view = crop === "head" ? {x: 100, y: 40, w: 200, h: 200} : {x: 0, y: 0, w: RIG.viewW, h: RIG.viewH};
  const flipTransform = flip ? `translate(${RIG.viewW} 0) scale(-1 1)` : undefined;
  const squashTransform = `translate(200 530) scale(${1 + squash} ${1 - squash}) translate(-200 -530)`;

  return (
    <svg
      width={view.w * scale}
      height={view.h * scale}
      viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
      style={{
        position: "absolute",
        left: x - (anchor.x - view.x) * scale,
        top: y - (anchor.y - view.y) * scale,
        overflow: crop === "head" ? "hidden" : "visible",
      }}
    >
      <g transform={flipTransform}>
        <g transform={squashTransform}>
          {/* legs */}
          <Limb pts={[sk.hip, sk.kneeL, sk.footL]} color={sleeves} />
          <Limb pts={[sk.hip, sk.kneeR, sk.footR]} color={sleeves} />
          <Foot at={sk.footL} />
          <Foot at={sk.footR} />

          {/* torso */}
          <line x1={sk.hip.x} y1={sk.hip.y} x2={sk.shoulder.x} y2={sk.shoulder.y} stroke={CHARACTER.line} strokeWidth={40} strokeLinecap="round" />
          <line x1={sk.hip.x} y1={sk.hip.y} x2={sk.shoulder.x} y2={sk.shoulder.y} stroke={costume.color} strokeWidth={30} strokeLinecap="round" />

          {/* suit lapels and tie, chain */}
          <g transform={`translate(${sk.shoulder.x} ${sk.shoulder.y}) rotate(${joints.lean})`}>
            {costume.outfit === "suit" ? (
              <>
                <path d="M -12 -12 L 0 14 L 12 -12 Z" fill={CHARACTER.head} />
                <path d="M -5 -4 L 5 -4 L 8 40 L 0 52 L -8 40 Z" fill={MONEY.purple} stroke={CHARACTER.line} strokeWidth={STROKE.detail} strokeLinejoin="round" />
              </>
            ) : null}
            {costume.accessory === "goldChain" ? (
              <>
                <path d="M -18 -8 Q 0 26 18 -8" fill="none" stroke={MONEY.gold} strokeWidth={5} strokeLinecap="round" />
                <circle cx={0} cy={16} r={5} fill={MONEY.gold} stroke={CHARACTER.line} strokeWidth={STROKE.detail} />
              </>
            ) : null}
          </g>

          {/* pocket linings sit behind the hands */}
          {pose === "pocketsOut" ? (
            <>
              <PocketLining at={sk.handL} />
              <PocketLining at={sk.handR} />
            </>
          ) : null}

          {/* left arm */}
          <Limb pts={[sk.shoulder, sk.elbowL, sk.handL]} color={sleeves} />
          <Hand at={sk.handL} />
          {leftItem ? <HandItem kind={leftItem} at={sk.handL} angle={absForearmL} /> : null}

          {/* neck and head */}
          <line x1={sk.neck.x} y1={sk.neck.y} x2={sk.head.x} y2={sk.head.y} stroke={CHARACTER.line} strokeWidth={STROKE.body} strokeLinecap="round" />
          <g transform={`translate(${sk.head.x} ${sk.head.y}) rotate(${joints.lean + joints.headTilt})`}>
            <circle r={RIG.headR} fill={CHARACTER.head} stroke={CHARACTER.line} strokeWidth={STROKE.head} />
            <Face
              spec={EXPRESSIONS[expression]}
              lookAt={lookAt}
              blinking={isBlinking(frame, seed)}
              frame={frame}
              fps={fps}
              moustache={costume.moustache}
            />
            <Hat name={costume.hat} />
          </g>

          {/* right arm is drawn last so a facepalm covers the face */}
          <Limb pts={[sk.shoulder, sk.elbowR, sk.handR]} color={sleeves} />
          <Hand at={sk.handR} />
          {rightItem ? <HandItem kind={rightItem} at={sk.handR} angle={absForearmR} /> : null}
        </g>
      </g>
    </svg>
  );
};