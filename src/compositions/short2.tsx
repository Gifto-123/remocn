import React from "react";
import {Audio} from "@remotion/media";
import {spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {CANVAS_PRESETS, EDITORIAL_PALETTE as P, planHand} from "../whiteboard/core";
import {HandCheck, HandCross} from "../whiteboard/annotations";
import {CoinStack, DoublingCoins, Draw, House, QMark, Safe, Seesaw} from "../whiteboard/illustration";
import {HandBarChart} from "../whiteboard/data";
import {
  Beat,
  CT,
  ColorBlock,
  Num,
  PaperSurface,
  Pic,
  ProgressChip,
  blockTextColor,
} from "../whiteboard/layout";
import {CameraPush, Pop} from "../whiteboard/motion";
import {ShortAudio, cueAt, handPlanSfx, mergeSfx} from "../whiteboard/audio";

export const SHORT2_WIDTH = CANVAS_PRESETS.youtubeShort.width;
export const SHORT2_HEIGHT = CANVAS_PRESETS.youtubeShort.height;
export const SHORT2_FPS = CANVAS_PRESETS.youtubeShort.fps;
/** Narration ends 47.68s (1430f). +10f tail. mp3 is 780548 B; set exact length if different. */
export const SHORT_DURATION = 1440;

/** Voice files live flat in public/narration/ (not public/narration/short2/). */
const VOICE_MP3 = "narration/short2.mp3";
/** Flip to true after `pnpm export-sfx` renders public/audio/short2/sfx.wav. */
const SFX_RENDERED = false;

/* Images (accepted with waivers, see Phase 3). */
const IMG = {
  jar: staticFile("assets/short2/Stick_figure_hugging_money_jar_657f4c2c.jpg"),
  bags: staticFile("assets/short2/Man_carrying_shopping_bags_bdcd55e4.jpg"),
  tempt: staticFile("assets/short2/Stick_figure_reaching_for_money_7ca9794a.jpg"),
  jars4: staticFile("assets/short2/Four_jars_holding_banknotes_457119a7.jpg"),
  think: staticFile("assets/short2/Stick-figure_man_thinking_pose_21c52f0d.jpg"),
};

const W = SHORT2_WIDTH;
const H = SHORT2_HEIGHT;
const FULL = {position: "absolute", left: 0, top: 0, width: W, height: H} as const;
const INK = {stroke: P.ink, strokeLinecap: "round", strokeLinejoin: "round"} as const;
const hero = (size: number) => Math.round((W - size) / 2);

/* Beat windows (absolute frames @30fps) = narration word starts × 30. */
const S = [0, 76, 130, 223, 311, 448, 573, 701, 843, 993, 1117, 1246, 1304, 1366] as const;
const END = SHORT_DURATION;
const len = (i: number) => (i + 1 < S.length ? S[i + 1] : END) - S[i];

/* ───────────── Hand plans (beat-local `at` = narration word start) ───────────── */
const P1 = planHand(
  {pic: {at: 2, draw: 32}, text: {at: 44, draw: 20}},
  {label: "short2/1", limit: len(0) + 8},
);
const P2 = planHand(
  {pic: {at: 2, draw: 30}, text: {at: 40, draw: 14}},
  {label: "short2/2", limit: len(1) + 8},
);
const P3 = planHand(
  {stack: {at: 4, draw: 30}, jars: {at: 50, draw: 14}, text: {at: 64, draw: 18}},
  {label: "short2/3", limit: len(2) + 8},
);
const P4 = planHand(
  {jar: {at: 2, draw: 14}, text: {at: 21, draw: 16}, bag: {at: 54, draw: 18}},
  {label: "short2/4", limit: len(3) + 8},
);
const P5 = planHand(
  {house: {at: 4, draw: 16}, t1: {at: 22, draw: 16}, jar: {at: 72, draw: 14}, t2: {at: 86, draw: 16}},
  {label: "short2/5", limit: len(4) + 8},
);
const P6 = planHand(
  {safe: {at: 4, draw: 16}, t1: {at: 27, draw: 20}, bag: {at: 70, draw: 16}, cross: {at: 98, draw: 10}},
  {label: "short2/6", limit: len(5) + 8},
);
const P7 = planHand(
  {t1: {at: 25, draw: 18}, jar: {at: 70, draw: 14}, t2: {at: 86, draw: 16}},
  {label: "short2/7", limit: len(6) + 8},
);
const P8 = planHand({chart: {at: 74, draw: 44}}, {label: "short2/8", limit: len(7) + 8});
const P9 = planHand({chart: {at: 2, draw: 56}}, {label: "short2/9", limit: len(8) + 8});
const P10 = planHand(
  {stack: {at: 2, draw: 22}, t1: {at: 28, draw: 16}, jars: {at: 64, draw: 18}, t2: {at: 88, draw: 16}},
  {label: "short2/10", limit: len(9) + 8},
);
const P11 = planHand(
  {t1: {at: 43, draw: 18}, t2: {at: 107, draw: 14}},
  {label: "short2/11", limit: len(10) + 8},
);
const P12 = planHand(
  {pic: {at: 2, draw: 28}, text: {at: 32, draw: 18}},
  {label: "short2/12", limit: len(11) + 8},
);
const chk = {draw: 5, enter: 2, exit: 1};
const P13 = planHand(
  {
    pic: {at: 0, draw: 18, enter: 2, exit: 1},
    c1: {at: 24, ...chk},
    c2: {at: 33, ...chk},
    c3: {at: 42, ...chk},
    c4: {at: 51, ...chk},
  },
  {label: "short2/13", limit: len(12) + 8},
);
const P14 = planHand(
  {pic: {at: 2, draw: 22}, text: {at: 38, draw: 16}},
  {label: "short2/14", limit: len(13)},
);

/** SFX cue sheet from the same plans the beats render with. whoosh on every beat and shot cut. */
export const SFX = mergeSfx(
  handPlanSfx(P1, {start: S[0]}),
  handPlanSfx(P2, {start: S[1]}),
  handPlanSfx(P3, {start: S[2]}),
  handPlanSfx(P4, {start: S[3]}),
  handPlanSfx(P5, {start: S[4]}),
  handPlanSfx(P6, {start: S[5]}),
  handPlanSfx(P7, {start: S[6]}),
  handPlanSfx(P8, {start: S[7]}),
  handPlanSfx(P9, {start: S[8]}),
  handPlanSfx(P10, {start: S[9]}),
  handPlanSfx(P11, {start: S[10]}),
  handPlanSfx(P12, {start: S[11]}),
  handPlanSfx(P13, {start: S[12]}),
  handPlanSfx(P14, {start: S[13]}),
  ...S.slice(1).map((f) => cueAt(f, "whooshTransition")),
  /* shot cuts inside beats (beat start + local cut frame) */
  cueAt(S[0] + 38, "whooshTransition"),
  cueAt(S[2] + 46, "whooshTransition"),
  cueAt(S[3] + 48, "whooshTransition"),
  cueAt(S[4] + 69, "whooshTransition"),
  cueAt(S[5] + 63, "whooshTransition"),
  cueAt(S[6] + 64, "whooshTransition"),
  cueAt(S[7] + 71, "whooshTransition"),
  cueAt(S[8] + 50, "whooshTransition"),
  cueAt(S[8] + 100, "whooshTransition"),
  cueAt(S[9] + 62, "whooshTransition"),
  cueAt(S[10] + 65, "whooshTransition"),
  /* accents, max 1 per beat */
  cueAt(S[7] + 15, "ping"),
  cueAt(S[12] + 51, "pop"),
);

/* ───────────── local helpers (module-private) ───────────── */

/** Renders children only while the beat-local frame is in [a, b). Children keep beat-local frames. */
const Shot: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const f = useCurrentFrame();
  return f >= a && f < b ? <>{children}</> : null;
};

/** Verb "drop": child falls in from above and settles. */
const Drop: React.FC<{delay: number; children: React.ReactNode}> = ({delay, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: Math.max(0, f - delay), fps, config: {damping: 11, stiffness: 140}});
  return (
    <div style={{...FULL, transform: `translateY(${-(1 - p) * 420}px)`, opacity: f >= delay ? 1 : 0}}>
      {children}
    </div>
  );
};

/** Verb "shake": child jitters sideways from `delay`. */
const Shake: React.FC<{delay: number; amp?: number; children: React.ReactNode}> = ({delay, amp = 8, children}) => {
  const f = useCurrentFrame();
  const k = f >= delay ? Math.sin((f - delay) * 1.7) * amp : 0;
  return <div style={{...FULL, transform: `translateX(${k}px)`}}>{children}</div>;
};

const Jar: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 360 360">
    <ellipse cx={180} cy={344} rx={112} ry={11} fill={P.shadow} />
    <rect x={100} y={22} width={160} height={44} rx={12} fill={P.paperAlt} strokeWidth={9} {...INK} />
    <path
      d="M112 66H248V90Q300 112 300 164V300Q300 332 268 332H92Q60 332 60 300V164Q60 112 112 90Z"
      fill={color}
      strokeWidth={9}
      {...INK}
    />
    <rect x={100} y={170} width={160} height={100} rx={12} fill={P.paperCard} strokeWidth={7} {...INK} />
  </svg>
);

const Bag: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 360 360">
    <ellipse cx={180} cy={344} rx={112} ry={11} fill={P.shadow} />
    <path d="M130 112C130 36 230 36 230 112" fill="none" strokeWidth={10} {...INK} />
    <path d="M66 112H294L276 330H84Z" fill={color} strokeWidth={9} {...INK} />
    <path d="M72 168H288" fill="none" strokeWidth={7} {...INK} />
    <circle cx={180} cy={240} r={34} fill={P.paperCard} strokeWidth={7} {...INK} />
  </svg>
);

const JAR_COLORS = [P.sage, P.terracotta, P.slate, P.mustard];

/** 2×2 grid (720 wide) or single row (890 wide) of the four account jars. */
const Jars: React.FC<{layout: "grid" | "row"}> = ({layout}) => {
  const size = layout === "grid" ? 350 : 215;
  const gap = layout === "grid" ? 20 : 10;
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap,
        width: layout === "grid" ? size * 2 + gap : size * 4 + gap * 3,
      }}
    >
      {JAR_COLORS.map((c) => (
        <Jar key={c} size={size} color={c} />
      ))}
    </div>
  );
};

const CoinDot: React.FC<{cx: number; cy: number; r: number; o?: number}> = ({cx, cy, r, o = 1}) => (
  <g opacity={o}>
    <circle cx={cx} cy={cy} r={r} fill={P.mustard} strokeWidth={Math.max(3, r * 0.2)} {...INK} />
    <circle cx={cx} cy={cy} r={r * 0.55} fill="none" strokeWidth={Math.max(2, r * 0.1)} {...INK} />
  </g>
);

/** Verb "drain": coins keep falling out of the empty pockets (B2). Positions are px on the 1080×1920 canvas. */
const FallingCoins: React.FC<{start: number}> = ({start}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const pockets = [
    {x: 394, y: 1190},
    {x: 724, y: 1200},
    {x: 352, y: 1250},
  ];
  return (
    <svg width={W} height={H} style={{position: "absolute", left: 0, top: 0}}>
      {pockets.map((p, i) => {
        const t = (((f - start + i * 8) % 26) + 26) % 26 / 26;
        return <CoinDot key={i} cx={p.x} cy={p.y + t * 190} r={24} o={1 - t * 0.6} />;
      })}
    </svg>
  );
};

/** Verb "slide": coins stream out of the jar to the right and fade at the safe edge (B5). */
const SlideCoins: React.FC<{start: number}> = ({start}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  return (
    <svg width={W} height={H} style={{position: "absolute", left: 0, top: 0}}>
      {[0, 1, 2].map((i) => {
        const t = (((f - start + i * 10) % 30) + 30) % 30 / 30;
        return <CoinDot key={i} cx={720 + t * 240} cy={640 + i * 70} r={28} o={1 - t * t} />;
      })}
    </svg>
  );
};

/** Verb "flow": payday coins run down 4 curves into the 4 jars (B10). */
const PayFlow: React.FC<{start: number}> = ({start}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const rowX = (W - (215 * 4 + 10 * 3)) / 2;
  const targets = [0, 1, 2, 3].map((i) => rowX + i * 225 + 107);
  const src = {x: 540, y: 300};
  const endY = 790;
  return (
    <svg width={W} height={H} style={{position: "absolute", left: 0, top: 0}}>
      {targets.map((ex, i) => {
        const cx = (src.x + ex) / 2 + (i < 2 ? -30 : 30);
        const cy = 540;
        return (
          <g key={i}>
            <path
              d={`M${src.x} ${src.y} Q${cx} ${cy} ${ex} ${endY}`}
              fill="none"
              strokeWidth={6}
              strokeDasharray="16 16"
              {...INK}
            />
            {[0, 1, 2].map((k) => {
              const t = (((f - start) / 40 + k / 3) % 1 + 1) % 1;
              const u = 1 - t;
              const x = u * u * src.x + 2 * u * t * cx + t * t * ex;
              const y = u * u * src.y + 2 * u * t * cy + t * t * endY;
              return <CoinDot key={k} cx={x} cy={y} r={20} />;
            })}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Short 2: four-account money system. Narration 0.05–47.68s. Beats (abs frames @30fps):
 *  1    0–76    one account is the problem        A  grow (CameraPush)
 *  2   76–130   one pot = overspending            A  drain (falling coins)
 *  3  130–223   split into four                   C  pop
 *  4  223–311   1/4 spending                      C  drop
 *  5  311–448   2/4 bills, automatic              C  slide
 *  6  448–573   3/4 emergency fund                C  shake
 *  7  573–701   4/4 investing, leaves first       C  double, stack
 *  8  701–843   3,000 income, 1,500 spending      B  count
 *  9  843–993   800 / 400 / 300                   B  grow (bars)
 * 10  993–1117  payday auto-flows into four       B  flow
 * 11 1117–1246  system beats willpower            C  tip
 * 12 1246–1304  one account tempts                A  shake
 * 13 1304–1366  four accounts = plan              A  pop
 * 14 1366–1440  which account first?              A  pop
 * Density: ≤2 MarkerText/beat, ≤3 words/text. Account colours: spend sage, bills terracotta, emergency slate, invest mustard.
 */
export const Short2: React.FC = () => {
  return (
    <PaperSurface variant="paper" backgroundColor={P.paper} grain={0.04}>
      {SFX_RENDERED ? <ShortAudio short="short2" voice={VOICE_MP3} /> : <Audio src={staticFile(VOICE_MP3)} />}

      {/* 1 · hook: one account */}
      <Beat from={S[0]} to={S[1]}>
        <CameraPush from={1} to={1.1} delay={38} duration={38} x={540} y={900}>
          <Pic {...P1.pic} src={IMG.jar} x={0} y={0} w={W} h={H} />
        </CameraPush>
        <Shot a={38} b={len(0) + 8}>
          <CT {...P1.text} text="ONE ACCOUNT" y={220} fontSize={140} color={P.terracotta} />
        </Shot>
      </Beat>

      {/* 2 · overspend */}
      <Beat from={S[1]} to={S[2]}>
        <Pic {...P2.pic} src={IMG.bags} x={0} y={0} w={W} h={H} />
        <FallingCoins start={34} />
        <CT {...P2.text} text="OVERSPEND" y={220} fontSize={140} color={P.crimson} />
      </Beat>

      {/* 3 · four accounts */}
      <Beat from={S[2]} to={S[3]}>
        <Shot a={0} b={46}>
          <Pop delay={4}>
            <Draw {...P3.stack} x={hero(720)} y={330} width={720} height={720}>
              <CoinStack size={720} />
            </Draw>
          </Pop>
        </Shot>
        <Shot a={46} b={len(2) + 8}>
          <Pop delay={46} from={0.8}>
            <Draw {...P3.jars} x={hero(720)} y={330} width={720} height={720}>
              <Jars layout="grid" />
            </Draw>
          </Pop>
          <CT {...P3.text} text="4 ACCOUNTS" y={1120} fontSize={128} />
        </Shot>
      </Beat>

      {/* 4 · 1/4 spending */}
      <Beat from={S[3]} to={S[4]}>
        <ProgressChip index={1} total={4} delay={0} fontSize={80} />
        <Shot a={0} b={48}>
          <Draw {...P4.jar} x={hero(720)} y={340} width={720} height={720}>
            <Jar size={720} color={P.sage} />
          </Draw>
          <CT {...P4.text} text="SPENDING" y={1120} fontSize={128} color={P.sageDark} />
        </Shot>
        <Shot a={48} b={len(3) + 8}>
          <Drop delay={48}>
            <Draw {...P4.bag} x={hero(720)} y={340} width={720} height={720}>
              <Bag size={720} color={P.sage} />
            </Draw>
          </Drop>
        </Shot>
      </Beat>

      {/* 5 · 2/4 bills, automatic */}
      <Beat from={S[4]} to={S[5]}>
        <ProgressChip index={2} total={4} delay={0} fontSize={80} />
        <Shot a={0} b={69}>
          <Draw {...P5.house} x={hero(720)} y={340} width={720} height={720}>
            <House size={720} />
          </Draw>
          <CT {...P5.t1} text="BILLS" y={1110} fontSize={200} color={P.terracotta} />
        </Shot>
        <Shot a={69} b={len(4) + 8}>
          <Draw {...P5.jar} x={hero(720)} y={340} width={720} height={720}>
            <Jar size={720} color={P.terracotta} />
          </Draw>
          <SlideCoins start={78} />
          <CT {...P5.t2} text="AUTO" y={1110} fontSize={240} />
        </Shot>
      </Beat>

      {/* 6 · 3/4 emergency fund */}
      <Beat from={S[5]} to={S[6]}>
        <ProgressChip index={3} total={4} delay={0} fontSize={80} />
        <Shot a={0} b={63}>
          <Draw {...P6.safe} x={hero(720)} y={340} width={720} height={720}>
            <Safe size={720} />
          </Draw>
          <CT {...P6.t1} text="EMERGENCY" y={1120} fontSize={128} color={P.slate} />
        </Shot>
        <Shot a={63} b={len(5) + 8}>
          <Shake delay={90}>
            <Draw {...P6.bag} x={hero(720)} y={340} width={720} height={720}>
              <Bag size={720} color={P.terracotta} />
            </Draw>
          </Shake>
          <HandCross {...P6.cross} x={260} y={420} size={560} color={P.crimson} />
        </Shot>
      </Beat>

      {/* 7 · 4/4 investing */}
      <Beat from={S[6]} to={S[7]}>
        <ProgressChip index={4} total={4} delay={0} fontSize={80} />
        <Shot a={0} b={64}>
          <Pop delay={4}>
            <div style={{position: "absolute", left: hero(720), top: 340}}>
              <DoublingCoins size={720} start={4} step={12} doublings={4} />
            </div>
          </Pop>
          <CT {...P7.t1} text="INVEST" y={1110} fontSize={200} color={P.sageDark} />
        </Shot>
        <Shot a={64} b={len(6) + 8}>
          <Draw {...P7.jar} x={hero(720)} y={340} width={720} height={720}>
            <Jar size={720} color={P.mustard} />
          </Draw>
          <Drop delay={72}>
            <div style={{position: "absolute", left: hero(360), top: 150}}>
              <CoinStack size={360} />
            </div>
          </Drop>
          <CT {...P7.t2} text="FIRST" y={1110} fontSize={240} />
        </Shot>
      </Beat>

      {/* 8 · 3,000 income, 1,500 spending */}
      <Beat from={S[7]} to={S[8]}>
        <Shot a={0} b={71}>
          <Pop delay={12} from={0.7}>
            <Num value={3000} from={0} delay={12} duration={18} x={0} y={780} width={W} textAlign="center" fontSize={240} />
          </Pop>
        </Shot>
        <Shot a={71} b={len(7) + 8}>
          <HandBarChart
            {...P8.chart}
            x={90}
            y={260}
            width={900}
            height={900}
            maxValue={3000}
            showGrid={false}
            showValues={false}
            showLabels={false}
            strokeWidth={12}
            fillOpacity={1}
            axisColor={P.ink}
            data={[
              {label: "", value: 3000, color: P.slate},
              {label: "", value: 1500, color: P.sage},
            ]}
          />
          <Shot a={92} b={len(7) + 8}>
            <Num value={1500} from={3000} delay={92} duration={18} x={0} y={1240} width={W} textAlign="center" fontSize={200} color={P.sageDark} />
          </Shot>
        </Shot>
      </Beat>

      {/* 9 · 800 / 400 / 300 */}
      <Beat from={S[8]} to={S[9]}>
        <HandBarChart
          {...P9.chart}
          x={90}
          y={230}
          width={900}
          height={900}
          maxValue={1500}
          showGrid={false}
          showValues={false}
          showLabels={false}
          strokeWidth={12}
          fillOpacity={1}
          axisColor={P.ink}
          data={[
            {label: "", value: 1500, color: P.sage},
            {label: "", value: 800, color: P.terracotta},
            {label: "", value: 400, color: P.slate},
            {label: "", value: 300, color: P.mustard},
          ]}
        />
        <Shot a={0} b={50}>
          <Num value={800} from={0} delay={6} duration={16} x={0} y={1230} width={W} textAlign="center" fontSize={220} color={P.terracotta} />
        </Shot>
        <Shot a={50} b={100}>
          <Num value={400} from={0} delay={52} duration={16} x={0} y={1230} width={W} textAlign="center" fontSize={220} color={P.slate} />
        </Shot>
        <Shot a={100} b={len(8) + 8}>
          <Num value={300} from={0} delay={102} duration={16} x={0} y={1230} width={W} textAlign="center" fontSize={220} color={P.mustard} />
        </Shot>
      </Beat>

      {/* 10 · payday auto-flows */}
      <Beat from={S[9]} to={S[10]}>
        <Shot a={0} b={62}>
          <Pop delay={4}>
            <Draw {...P10.stack} x={hero(720)} y={330} width={720} height={720}>
              <CoinStack size={720} />
            </Draw>
          </Pop>
          <CT {...P10.t1} text="PAYDAY" y={1110} fontSize={200} color={P.sageDark} />
        </Shot>
        <Shot a={62} b={len(9) + 8}>
          <Draw {...P10.jars} x={hero(890)} y={760} width={890} height={215}>
            <Jars layout="row" />
          </Draw>
          <PayFlow start={66} />
          <CT {...P10.t2} text="AUTOMATIC" y={1040} fontSize={140} />
        </Shot>
      </Beat>

      {/* 11 · system beats willpower */}
      <Beat from={S[10]} to={S[11]}>
        <ColorBlock color="slate" delay={0} wipe="up" />
        <Shot a={0} b={65}>
          <div style={{position: "absolute", left: hero(800), top: 420}}>
            <Seesaw size={800} start={6} left={1} right={0.15} leftColor={P.mustard} rightColor={P.sage} />
          </div>
          <CT {...P11.t1} text="WILLPOWER" y={1300} fontSize={128} color={blockTextColor("slate")} />
        </Shot>
        <Shot a={65} b={len(10) + 8}>
          <div style={{position: "absolute", left: hero(800), top: 420}}>
            <Seesaw size={800} start={68} left={0.15} right={1} leftColor={P.mustard} rightColor={P.sage} />
          </div>
          <CT {...P11.t2} text="SYSTEM" y={1300} fontSize={200} color={blockTextColor("slate")} />
        </Shot>
      </Beat>

      {/* 12 · one account tempts */}
      <Beat from={S[11]} to={S[12]}>
        <Shake delay={38} amp={6}>
          <Pic {...P12.pic} src={IMG.tempt} x={0} y={0} w={W} h={H} />
        </Shake>
        <CT {...P12.text} text="TEMPTATION" y={220} fontSize={140} color={P.crimson} />
      </Beat>

      {/* 13 · four accounts = plan */}
      <Beat from={S[12]} to={S[13]}>
        <Pop delay={0} from={0.92}>
          <Pic {...P13.pic} src={IMG.jars4} x={0} y={0} w={W} h={H} />
        </Pop>
        <HandCheck {...P13.c1} x={210} y={463} size={170} color={P.sageDark} />
        <HandCheck {...P13.c2} x={695} y={463} size={170} color={P.sageDark} />
        <HandCheck {...P13.c3} x={210} y={1279} size={170} color={P.sageDark} />
        <HandCheck {...P13.c4} x={695} y={1279} size={170} color={P.sageDark} />
      </Beat>

      {/* 14 · CTA */}
      <Beat from={S[13]} to={END} last>
        <Pop delay={0} from={0.94}>
          <Pic {...P14.pic} src={IMG.think} x={0} y={0} w={W} h={H} />
        </Pop>
        <CT {...P14.text} text="OPEN FIRST?" y={220} fontSize={140} />
        <Pop delay={44} x={760} y={430}>
          <QMark width={150} />
        </Pop>
      </Beat>
    </PaperSurface>
  );
};
