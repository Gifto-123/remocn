import React from "react";
import {Composition} from "remotion";

import {Short1, SHORT_DURATION, SHORT1_FPS, SHORT1_HEIGHT, SHORT1_WIDTH} from "./compositions/short1";
import {
  Short2,
  SHORT_DURATION as SHORT2_DURATION,
  SHORT2_FPS,
  SHORT2_HEIGHT,
  SHORT2_WIDTH,
} from "./compositions/short2";

export const RemotionRoot: React.FC = () => {
  return (
    <>
<Composition id="Short1" component={Short1} durationInFrames={SHORT_DURATION} fps={SHORT1_FPS} width={SHORT1_WIDTH} height={SHORT1_HEIGHT} />
<Composition id="Short2" component={Short2} durationInFrames={SHORT2_DURATION} fps={SHORT2_FPS} width={SHORT2_WIDTH} height={SHORT2_HEIGHT} />

    </>
  );
};
