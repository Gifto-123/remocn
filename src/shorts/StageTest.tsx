import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {CANVAS, SafeZoneGuide, STAGE, Stage} from "../kit/stage";

export const STAGE_TEST_DURATION = 150;

/** Content laid out in the stage box. Touches both edges so the mirror is visible. */
const TestContent: React.FC = () => {
  const frame = useCurrentFrame();

  // Ball sweeps from edge to edge and back.
  const t = interpolate(
    frame,
    [0, STAGE_TEST_DURATION / 2, STAGE_TEST_DURATION],
    [0, 1, 0],
  );
  const ballX = interpolate(t, [0, 1], [60, STAGE.width - 60]);

  return (
    <AbsoluteFill style={{backgroundColor: "#3f5b45"}}>
      {/* Edge stripes: should reappear mirrored in the pillars */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 300,
          width: 120,
          height: 300,
          backgroundColor: "#f2b705",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 700,
          width: 120,
          height: 300,
          backgroundColor: "#e63946",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1100,
          width: STAGE.width,
          height: 120,
          backgroundColor: "#2a9d8f",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: ballX - 60,
          top: 880,
          width: 120,
          height: 120,
          borderRadius: "50%",
          backgroundColor: "#ffffff",
        }}
      />
    </AbsoluteFill>
  );
};

export const StageTest: React.FC = () => {
  return (
    <AbsoluteFill>
      <Stage>
        <TestContent />
      </Stage>
      <SafeZoneGuide />
    </AbsoluteFill>
  );
};

export const STAGE_TEST_CANVAS = CANVAS;
