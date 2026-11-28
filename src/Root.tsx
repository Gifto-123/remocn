import React from "react";
import {Composition} from "remotion";

import {Short1, SHORT_DURATION, SHORT1_FPS, SHORT1_HEIGHT, SHORT1_WIDTH} from "./compositions/short1";

export const RemotionRoot: React.FC = () => {
  return (
    <>
<Composition id="Short1" component={Short1} durationInFrames={SHORT_DURATION} fps={SHORT1_FPS} width={SHORT1_WIDTH} height={SHORT1_HEIGHT} />

    </>
  );
};
