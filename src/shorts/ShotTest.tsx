import React from "react";
import {Character, COSTUMES} from "../kit/character";
import {shotSequenceDuration, ShotSequence, shotStand} from "../kit/shot";
import type {ShotSpec} from "../kit/shot";
import {STAGE} from "../kit/stage";
import {theme} from "../kit/theme";

const CENTER_X = STAGE.width / 2 + 60;

const ShotLabel: React.FC<{text: string}> = ({text}) => (
  <div
    style={{
      ...theme.labelStyle,
      position: "absolute",
      left: 0,
      right: 0,
      top: 230,
      fontSize: 48,
      WebkitTextStroke: "8px #000000",
    }}
  >
    {text}
  </div>
);

const WIDE = shotStand("wide");
const MEDIUM = shotStand("medium");

/** Six shots, one per type, covering all three camera presets. Every length is inside 60-120 frames. */
const SHOTS: ReadonlyArray<ShotSpec> = [
  {
    id: "wide",
    type: "wide",
    durationInFrames: 75,
    environment: "street1929",
    foreground: (
      <>
        <ShotLabel text="1 wide / locked" />
        <Character x={CENTER_X} y={WIDE.y} scale={WIDE.scale} costume={COSTUMES.narrator} pose="idle" seed="wide" />
      </>
    ),
  },
  {
    id: "medium-follow",
    type: "medium",
    durationInFrames: 90,
    environment: "street1929",
    camera: {kind: "follow", from: [-3, 1.5, 0], to: [3, 1.5, 0]},
    foreground: (
      <>
        <ShotLabel text="2 medium / follow" />
        <Character x={CENTER_X} y={MEDIUM.y} scale={MEDIUM.scale} costume={COSTUMES.narrator} pose="walk" seed="follow" />
      </>
    ),
  },
  {
    id: "closeup-pushin",
    type: "closeUp",
    durationInFrames: 75,
    environment: "kitchenTable",
    camera: {kind: "pushIn"},
    foreground: (
      <>
        <ShotLabel text="3 close-up / push-in" />
        <Character x={STAGE.width / 2} y={1000} scale={2.6} crop="head" costume={COSTUMES.narrator} expression="shock" seed="closeup" />
      </>
    ),
  },
  {
    id: "birdseye",
    type: "birdsEye",
    durationInFrames: 60,
    environment: "kitchenTable",
    foreground: <ShotLabel text="4 bird's-eye / locked" />,
  },
  {
    id: "pov",
    type: "pov",
    durationInFrames: 75,
    environment: "bankVault",
    foreground: <ShotLabel text="5 pov / locked" />,
  },
  {
    id: "cutaway",
    type: "cutaway",
    durationInFrames: 90,
    environment: "bankVault",
    foreground: <ShotLabel text="6 cutaway / locked" />,
  },
];

export const SHOT_TEST_DURATION = shotSequenceDuration(SHOTS);

export const ShotTest: React.FC = () => <ShotSequence shots={SHOTS} />;