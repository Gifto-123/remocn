import React from "react";
import {Composition} from "remotion";
import {CANVAS} from "./kit/stage";
import {StageTest, STAGE_TEST_DURATION} from "./shorts/StageTest";
import {ThemeTest, THEME_TEST_DURATION} from "./shorts/ThemeTest";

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
    </>
  );
};
