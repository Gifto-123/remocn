import React, {useEffect, useState} from "react";
import {Audio} from "@remotion/media";
import {staticFile, useDelayRender} from "remotion";
import {CANVAS_PRESETS, EDITORIAL_PALETTE as P, planHand} from "../whiteboard/core";
import {HandCross} from "../whiteboard/annotations";
import {
  Coin,
  CoinStack,
  Draw,
  House,
  Person,
  QMark,
  Safe,
  Wallet,
} from "../whiteboard/illustration";
import {DonutChart} from "../whiteboard/data";
import {
  Beat,
  CT,
  Captions,
  PaperSurface,
  wordsFromWhisper,
  type CaptionWord,
} from "../whiteboard/layout";
import {ShortAudio, cueAt, handPlanSfx, mergeSfx} from "../whiteboard/audio";

export const SHORT1_WIDTH = CANVAS_PRESETS.youtubeShort.width;
export const SHORT1_HEIGHT = CANVAS_PRESETS.youtubeShort.height;
export const SHORT1_FPS = CANVAS_PRESETS.youtubeShort.fps;
/** 44.4s from mp3 size (710749 B @128kbps). Narration ends 43.24s. Set exact mp3 length if different. */
export const SHORT_DURATION = 1333;

/** Voice files (move into public/narration/short1/ to match the workflow, then update both). */
const VOICE_MP3 = "narration/short1.mp3";
const VOICE_JSON = "narration/short1.json";
/** Captions band y≈1270. Content stays in y 200–1200. */
const CAPTIONS = true;
/** Flip to true after `pnpm export-sfx` renders public/audio/short1/sfx.wav. */
const SFX_RENDERED = false;

/* Beat windows (absolute frames @30fps). */
const S = [0, 119, 265, 487, 686, 828, 1031, 1163, 1255] as const;
const END = SHORT_DURATION;
const len = (i: number) => (i + 1 < S.length ? S[i + 1] : END) - S[i];

/* Hand plans. `at` = beat-local frame the pen touches paper (narration word start). */
const A = planHand(
  {
    person: {at: 4, draw: 24},
    text: {at: 34, draw: 22},
    q1: {at: 80, draw: 10},
    q2: {at: 92, draw: 10},
  },
  {label: "short1/1", limit: len(0) + 8},
);
const B = planHand(
  {wallet: {at: 10, draw: 22}, cross: {at: 46, draw: 12}, text: {at: 69, draw: 24}},
  {label: "short1/2", limit: len(1) + 8},
);
const C = planHand(
  {
    coin: {at: 24, draw: 14},
    t1: {at: 62, draw: 22},
    t2: {at: 132, draw: 26},
    stack: {at: 169, draw: 16},
  },
  {label: "short1/3", limit: len(2) + 8},
);
const D = planHand(
  {safe: {at: 26, draw: 20}, t1: {at: 75, draw: 20}, t2: {at: 114, draw: 20}},
  {label: "short1/4", limit: len(3) + 8},
);
const E = planHand(
  {debt: {at: 23, draw: 14}, donut: {at: 56, draw: 20}, pct: {at: 84, draw: 14}},
  {label: "short1/5", limit: len(4) + 8},
);
const F = planHand(
  {stack: {at: 16, draw: 20}, t1: {at: 51, draw: 22}, t2: {at: 154, draw: 22}},
  {label: "short1/6", limit: len(5) + 8},
);
const G = planHand(
  {house: {at: 17, draw: 20}, t1: {at: 85, draw: 16}, t2: {at: 113, draw: 18}},
  {label: "short1/7", limit: len(6) + 8},
);
const H = planHand(
  {person: {at: 4, draw: 26}, text: {at: 73, draw: 20}},
  {label: "short1/8", limit: len(7) + 8},
);
const I = planHand(
  {text: {at: 4, draw: 24}, person: {at: 34, draw: 20}, q: {at: 58, draw: 8}},
  {label: "short1/9", limit: len(8)},
);

/** SFX cue sheet, built from the same plans the beats render with. */
export const SFX = mergeSfx(
  handPlanSfx(A, {start: S[0]}),
  handPlanSfx(B, {start: S[1]}),
  handPlanSfx(C, {start: S[2], accent: {t2: "ping"}}),
  handPlanSfx(D, {start: S[3]}),
  handPlanSfx(E, {start: S[4], accent: {pct: "pop"}}),
  handPlanSfx(F, {start: S[5]}),
  handPlanSfx(G, {start: S[6], accent: {t1: "pop"}}),
  handPlanSfx(H, {start: S[7], accent: {text: "ping"}}),
  handPlanSfx(I, {start: S[8]}),
  ...S.slice(1).map((f) => cueAt(f, "whooshTransition")),
);

const useVoiceWords = (): CaptionWord[] => {
  const {delayRender, continueRender} = useDelayRender();
  const [words, setWords] = useState<CaptionWord[]>([]);
  useEffect(() => {
    if (!CAPTIONS) return;
    const handle = delayRender("short1 captions");
    fetch(staticFile(VOICE_JSON))
      .then((r) => r.json())
      .then((j) => setWords(wordsFromWhisper(j)))
      .catch(() => undefined)
      .finally(() => continueRender(handle));
  }, [delayRender, continueRender]);
  return words;
};

/** Donut sweep starts when the hand lifts. */
const DONUT_FROM = E.donut.delay + E.donut.handEnter + E.donut.duration;

/**
 * Short 1 — five money numbers. Narration 0.06–43.24s. Beats (abs frames @30fps):
 * 1    0–119   not knowing 5 numbers = confusing   (Person worried)
 * 2  119–265   income isn't what decides           (Wallet crossed out)
 * 3  265–487   rule of 72: 72 ÷ return             (Coin, CoinStack)
 * 4  487–686   emergency fund: 3–6 months expenses (Safe)
 * 5  686–828   debt payments under 20%             (DonutChart)
 * 6  828–1031  save 20%, not +1% return            (CoinStack)
 * 7 1031–1163  term life cover ≈ 10× income        (House)
 * 8 1163–1255  five numbers = simpler              (Person happy)
 * 9 1255–1333  which number are you missing?       (Person shrug)
 * Density: ≤2 texts/beat, ≤3 words/text. All visuals code-drawn.
 */
export const Short1: React.FC = () => {
  const words = useVoiceWords();
  return (
    <PaperSurface variant="paper" backgroundColor={P.paper} grain={0.04}>
      {SFX_RENDERED ? <ShortAudio short="short1" voice={VOICE_MP3} /> : <Audio src={staticFile(VOICE_MP3)} />}

      <Beat from={S[0]} to={S[1]}>
        <Draw {...A.person} x={380} y={230} width={320} height={640}>
          <Person pose="worried" width={320} />
        </Draw>
        <CT {...A.text} text="5 NUMBERS" y={900} fontSize={140} color={P.sageDark} />
        <Draw {...A.q1} x={240} y={270} width={90} height={126}>
          <QMark width={90} />
        </Draw>
        <Draw {...A.q2} x={730} y={330} width={90} height={126}>
          <QMark width={90} />
        </Draw>
      </Beat>

      <Beat from={S[1]} to={S[2]}>
        <Draw {...B.wallet} x={280} y={240} width={520} height={520}>
          <Wallet size={520} />
        </Draw>
        <HandCross {...B.cross} x={320} y={280} size={440} color={P.crimson} />
        <CT {...B.text} text="5 NUMBERS" y={830} fontSize={140} color={P.sageDark} />
      </Beat>

      <Beat from={S[2]} to={S[3]}>
        <Draw {...C.coin} x={400} y={220} width={280} height={280}>
          <Coin size={280} />
        </Draw>
        <CT {...C.t1} text="72 ÷ RETURN" y={540} fontSize={110} />
        <CT {...C.t2} text="8% = 9 YEARS" y={700} fontSize={100} color={P.sageDark} />
        <Draw {...C.stack} x={370} y={850} width={340} height={340}>
          <CoinStack size={340} />
        </Draw>
      </Beat>

      <Beat from={S[3]} to={S[4]}>
        <Draw {...D.safe} x={330} y={220} width={420} height={420}>
          <Safe size={420} />
        </Draw>
        <CT {...D.t1} text="3–6 MONTHS" y={680} fontSize={128} />
        <CT {...D.t2} text="EXPENSES" y={860} fontSize={140} color={P.sageDark} />
      </Beat>

      <Beat from={S[4]} to={S[5]}>
        <CT {...E.debt} text="DEBT" y={220} fontSize={120} color={P.crimson} />
        <Draw {...E.donut} x={280} y={380} width={520} height={520}>
          <DonutChart
            size={520}
            thickness={150}
            from={DONUT_FROM}
            dur={25}
            data={[
              {value: 20, color: P.crimson},
              {value: 80, color: P.sage},
            ]}
          />
        </Draw>
        <CT {...E.pct} text="20%" y={920} fontSize={220} />
      </Beat>

      <Beat from={S[5]} to={S[6]}>
        <Draw {...F.stack} x={320} y={230} width={440} height={440}>
          <CoinStack size={440} />
        </Draw>
        <CT {...F.t1} text="SAVE 20%" y={700} fontSize={160} color={P.sageDark} />
        <CT {...F.t2} text="NOT +1%" y={910} fontSize={160} color={P.crimson} />
      </Beat>

      <Beat from={S[6]} to={S[7]}>
        <Draw {...G.house} x={320} y={230} width={440} height={440}>
          <House size={440} />
        </Draw>
        <CT {...G.t1} text="10×" y={700} fontSize={240} />
        <CT {...G.t2} text="INCOME" y={1000} fontSize={130} color={P.slate} />
      </Beat>

      <Beat from={S[7]} to={S[8]}>
        <Draw {...H.person} x={380} y={240} width={320} height={640}>
          <Person pose="happy" width={320} />
        </Draw>
        <CT {...H.text} text="SIMPLER" y={920} fontSize={160} color={P.sageDark} />
      </Beat>

      <Beat from={S[8]} to={END} last>
        <CT {...I.text} text="WHICH NUMBER?" y={240} fontSize={96} />
        <Draw {...I.person} x={390} y={400} width={300} height={600}>
          <Person pose="shrug" width={300} />
        </Draw>
        <Draw {...I.q} x={730} y={430} width={120} height={168}>
          <QMark width={120} />
        </Draw>
      </Beat>

      {CAPTIONS ? <Captions captions={words} /> : null}
    </PaperSurface>
  );
};
