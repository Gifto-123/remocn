import React from "react";
import {Composition} from "remotion";
import {CANVAS} from "./kit/stage";
import {CharacterSheet, CHARACTER_SHEET_DURATION} from "./shorts/CharacterSheet";
import {ShotTest, SHOT_TEST_DURATION} from "./shorts/ShotTest";
import {StageTest, STAGE_TEST_DURATION} from "./shorts/StageTest";
import {ThemeTest, THEME_TEST_DURATION} from "./shorts/ThemeTest";
import {WorldTest, WORLD_TEST_DURATION} from "./shorts/WorldTest";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StageTest"
        component={StageTest}
        durationInFrames={STAGE_TEST_DURATION}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="ThemeTest"
        component={ThemeTest}
        durationInFrames={THEME_TEST_DURATION}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="CharacterSheet"
        component={CharacterSheet}
        durationInFrames={CHARACTER_SHEET_DURATION}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="WorldTest"
        component={WorldTest}
        durationInFrames={WORLD_TEST_DURATION}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="ShotTest"
        component={ShotTest}
        durationInFrames={SHOT_TEST_DURATION}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
    </>
  );
};