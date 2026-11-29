import type { ReactNode } from 'react';
import { Sequence, useVideoConfig } from 'remotion';

type TimeWindowProps = {
  showFrom?: number; // seconds, default 0
  showUntil?: number; // seconds, default = until the end of the video
  children: ReactNode;
};

// Gates 3D content by time. Inside <ThreeCanvas>, <Sequence> must use layout="none".
// Frames are rounded so a pose that ends at 5.29 s and one that starts at 5.30 s
// meet on the same frame: no gap and no overlap.
export const TimeWindow = ({ showFrom = 0, showUntil, children }: TimeWindowProps) => {
  const { fps } = useVideoConfig();
  const from = Math.round(showFrom * fps);
  const durationInFrames =
    showUntil === undefined ? Infinity : Math.max(1, Math.round(showUntil * fps) - from);

  return (
    <Sequence from={from} durationInFrames={durationInFrames} layout="none">
      {children}
    </Sequence>
  );
};
