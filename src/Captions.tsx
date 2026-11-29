import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import transcript from './transcript.json';

export const Captions = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const activeWord = transcript.find(
    (item) => currentTime >= item.start && currentTime <= item.end
  );

  if (!activeWord) return null;

  const wordStartFrame = Math.floor(activeWord.start * fps);
  const popScale = spring({
    frame: frame - wordStartFrame,
    fps,
    config: { damping: 12, stiffness: 280, mass: 0.4 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 280,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          transform: `scale(${0.85 + popScale * 0.15})`,
          fontFamily: 'Impact, Arial Black, sans-serif',
          fontSize: 88,
          fontWeight: 900,
          color: '#FFFFFF',
          textTransform: 'uppercase',
          letterSpacing: 2,
          textShadow: '0px 8px 0px #000000, -4px -4px 0px #000000, 4px -4px 0px #000000, -4px 4px 0px #000000, 4px 4px 0px #000000',
          textAlign: 'center',
          padding: '0 40px',
        }}
      >
        {activeWord.word}
      </div>
    </AbsoluteFill>
  );
};
