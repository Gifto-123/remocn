import React from "react";
import {Sequence} from "remotion";
import {Character, COSTUMES} from "../kit/character";
import type {ExpressionName, PoseName} from "../kit/character";
import {Stage, STAGE} from "../kit/stage";
import {theme} from "../kit/theme";
import {ENVIRONMENTS, FLOOR_Y, World} from "../kit/world";
import type {EnvironmentName} from "../kit/world";

const PAGE = 90;
export const WORLD_TEST_DURATION = PAGE * 3;

const PAGES: ReadonlyArray<{
  name: EnvironmentName;
  label: string;
  pose: PoseName;
  expression: ExpressionName;
}> = [
  {name: "bankVault", label: "Bank vault", pose: "idle", expression: "shock"},
  {name: "kitchenTable", label: "Kitchen table", pose: "shrug", expression: "sweat"},
  {name: "street1929", label: "1929 street", pose: "point", expression: "raisedBrows"},
];

const WorldPage: React.FC<(typeof PAGES)[number]> = ({name, label, pose, expression}) => {
  const {Scene, background} = ENVIRONMENTS[name];
  return (
    <Stage pillar={<div style={{position: "absolute", inset: 0, backgroundColor: background}} />}>
      <World
        background={background}
        foreground={
          <>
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
              {label}
            </div>
            <Character
              x={STAGE.width / 2 + 60}
              y={FLOOR_Y}
              costume={COSTUMES.narrator}
              pose={pose}
              poseStart={6}
              expression={expression}
              seed={name}
            />
          </>
        }
      >
        <Scene />
      </World>
    </Stage>
  );
};

export const WorldTest: React.FC = () => (
  <>
    {PAGES.map((page, i) => (
      <Sequence key={page.name} from={i * PAGE} durationInFrames={PAGE}>
        <WorldPage {...page} />
      </Sequence>
    ))}
  </>
);