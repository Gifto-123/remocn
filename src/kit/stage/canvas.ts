/** Single source of truth for the Shorts canvas, stage and safe zones. */
export const CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** Pillar width on each side (px). */
export const PILLAR_WIDTH = 80;

/** Centered content area. Everything in a short is composed inside this box. */
export const STAGE = {
  x: PILLAR_WIDTH,
  y: 0,
  width: CANVAS.width - PILLAR_WIDTH * 2, // 920
  height: CANVAS.height,
} as const;

/**
 * Key visuals and text stay inside this box (canvas coordinates).
 * Backgrounds may bleed to the stage edges.
 */
export const SAFE = {
  left: 100,
  right: 940,
  top: 200,
  bottom: 1480,
} as const;

/** Where captions sit (canvas coordinates), inside SAFE. */
export const CAPTION_BAND = {
  top: 1260,
  bottom: 1440,
  centerX: CANVAS.width / 2,
} as const;

/** Areas covered by the Shorts app UI (canvas coordinates). Studio guide only. */
export const SHORTS_UI = {
  top: {x: 0, y: 0, width: CANVAS.width, height: 200},
  bottom: {x: 0, y: 1480, width: CANVAS.width, height: 440},
  rightRail: {x: 960, y: 1000, width: 120, height: 480},
} as const;
