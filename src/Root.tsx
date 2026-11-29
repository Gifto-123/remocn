import React from "react";
import {Composition} from "remotion";

const Phase0Check: React.FC = () => null;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Phase0Check"
      component={Phase0Check}
      durationInFrames={1}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};