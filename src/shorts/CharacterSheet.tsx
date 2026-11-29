import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from "remotion";
import {
  Character,
  COSTUMES,
  headTurnAt,
  popIn,
  squashStretch,
} from "../kit/character";
import type {CostumeName, ExpressionName, PoseName} from "../kit/character";
import {CANVAS} from "../kit/stage";
import {ENV, theme} from "../kit/theme";

const MARGIN = 40;
const GAP = 24;
const TOP = 170;

const PAGE_COSTUMES = 90;
const PAGE_EXPRESSIONS = 90;
const PAGE_POSES = 120;
export const CHARACTER_SHEET_DURATION = PAGE_COSTUMES + PAGE_EXPRESSIONS + PAGE_POSES;

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

const cellRect = (i: number, cols: number, rows: number): Rect => {
  const width = (CANVAS.width - MARGIN * 2 - GAP * (cols - 1)) / cols;
  const height = (CANVAS.height - TOP - MARGIN - GAP * (rows - 1)) / rows;
  return {
    left: MARGIN + (i % cols) * (width + GAP),
    top: TOP + Math.floor(i / cols) * (height + GAP),
    width,
    height,
  };
};

const Cell: React.FC<{rect: Rect; label: string}> = ({rect, label}) => (
  <div
    style={{
      position: "absolute",
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      backgroundColor: ENV.tile,
      borderRadius: 28,
    }}
  >
    <div
      style={{
        ...theme.labelStyle,
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 14,
        fontSize: 34,
        WebkitTextStroke: "6px #000000",
      }}
    >
      {label}
    </div>
  </div>
);

const Title: React.FC<{text: string}> = ({text}) => (
  <div
    style={{
      ...theme.labelStyle,
      position: "absolute",
      top: 60,
      left: 0,
      right: 0,
      fontSize: 64,
      WebkitTextStroke: "8px #000000",
    }}
  >
    {text}
  </div>
);

const COSTUME_CELLS: ReadonlyArray<{name: CostumeName; label: string}> = [
  {name: "narrator", label: "Narrator"},
  {name: "personA", label: "Person A"},
  {name: "personB", label: "Person B"},
  {name: "banker", label: "Banker"},
  {name: "tycoon", label: "Top hat tycoon"},
  {name: "clerk", label: "Bowler clerk"},
  {name: "police", label: "Police"},
  {name: "richBroke", label: "Rich-looking broke"},
];

const CostumesPage: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: ENV.night}}>
      <Title text="Costumes" />
      {COSTUME_CELLS.map((cell, i) => {
        const rect = cellRect(i, 2, 4);
        const pop = popIn(frame, fps, i * 4);
        return (
          <React.Fragment key={cell.name}>
            <Cell rect={rect} label={cell.label} />
            <Character
              x={rect.left + rect.width / 2}
              y={rect.top + rect.height - 64}
              scale={0.62 * pop}
              costume={COSTUMES[cell.name]}
              seed={cell.name}
              squash={cell.name === "narrator" ? squashStretch(frame, fps, 45, 0.16) : 0}
            />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

const EXPRESSION_CELLS: ReadonlyArray<{name: ExpressionName; label: string}> = [
  {name: "neutral", label: "Neutral"},
  {name: "wideEyes", label: "Wide eyes"},
  {name: "raisedBrows", label: "Raised brows"},
  {name: "shock", label: "Shock"},
  {name: "slySmile", label: "Sly smile"},
  {name: "sweat", label: "Sweat"},
  {name: "eyeRoll", label: "Eye-roll"},
  {name: "frown", label: "Frown"},
];

const ExpressionsPage: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: ENV.night}}>
    <Title text="Expressions" />
    {EXPRESSION_CELLS.map((cell, i) => {
      const rect = cellRect(i, 2, 4);
      return (
        <React.Fragment key={cell.name}>
          <Cell rect={rect} label={cell.label} />
          <Character
            x={rect.left + rect.width / 2}
            y={rect.top + (rect.height - 56) / 2}
            scale={1.5}
            crop="head"
            costume={COSTUMES.narrator}
            expression={cell.name}
            seed={cell.name}
          />
        </React.Fragment>
      );
    })}
  </AbsoluteFill>
);

const POSE_CELLS: ReadonlyArray<{name: PoseName; label: string}> = [
  {name: "idle", label: "Idle + head turn"},
  {name: "walk", label: "Walk"},
  {name: "point", label: "Point"},
  {name: "shrug", label: "Shrug"},
  {name: "facepalm", label: "Facepalm"},
  {name: "handOverCash", label: "Hand over cash"},
  {name: "swipeCard", label: "Swipe card"},
  {name: "pocketsOut", label: "Pockets out"},
  {name: "duck", label: "Duck"},
];

const PosesPage: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: ENV.night}}>
      <Title text="Poses" />
      {POSE_CELLS.map((cell, i) => {
        const rect = cellRect(i, 3, 3);
        return (
          <React.Fragment key={cell.name}>
            <Cell rect={rect} label={cell.label} />
            <Character
              x={rect.left + rect.width / 2}
              y={rect.top + rect.height - 70}
              scale={0.68}
              costume={COSTUMES.narrator}
              pose={cell.name}
              poseStart={6}
              lookAt={cell.name === "idle" ? headTurnAt(frame, fps, 25, 1) : 0}
              seed={cell.name}
            />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: ENV.night}}>
    <Sequence durationInFrames={PAGE_COSTUMES}>
      <CostumesPage />
    </Sequence>
    <Sequence from={PAGE_COSTUMES} durationInFrames={PAGE_EXPRESSIONS}>
      <ExpressionsPage />
    </Sequence>
    <Sequence from={PAGE_COSTUMES + PAGE_EXPRESSIONS} durationInFrames={PAGE_POSES}>
      <PosesPage />
    </Sequence>
  </AbsoluteFill>
);
