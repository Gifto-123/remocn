import {loadFont as loadFredoka} from "@remotion/google-fonts/Fredoka";
import {loadFont as loadLilitaOne} from "@remotion/google-fonts/LilitaOne";

/**
 * Official Remotion font loading. Each loadFont() call blocks rendering
 * until its font is ready, so it only needs to be imported.
 */
const fredoka = loadFredoka("normal", {
  weights: ["600"],
  subsets: ["latin"],
});

const lilitaOne = loadLilitaOne("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

/** Captions: rounded, playful. */
export const captionFontFamily = fredoka.fontFamily;

/** Labels: bold, punchy. */
export const labelFontFamily = lilitaOne.fontFamily;
