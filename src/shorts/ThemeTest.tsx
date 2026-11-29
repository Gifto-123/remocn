import React from "react";
import {AbsoluteFill} from "remotion";
import {Stage} from "../kit/stage";
import {
  CHARACTER,
  ENV,
  MONEY,
  STROKE,
  TEXT,
  captionStyle,
  labelStyle,
} from "../kit/theme";

export const THEME_TEST_DURATION = 90;

type Swatch = {name: string; color: string};

const toSwatches = (group: Record<string, string>): Swatch[] =>
  Object.entries(group).map(([name, color]) => ({name, color}));

const SwatchRow: React.FC<{title: string; swatches: Swatch[]}> = ({
  title,
  swatches,
}) => {
  return (
    <div style={{marginBottom: 36}}>
      <div
        style={{
          fontFamily: "sans-serif",
          fontSize: 28,
          color: TEXT.white,
          marginBottom: 12,
        }}
      >
        {title}
      </div>
      <div style={{display: "flex", flexWrap: "wrap", gap: 14}}>
        {swatches.map((s) => (
          <div key={s.name} style={{width: 132}}>
            <div
              style={{
                width: 132,
                height: 96,
                backgroundColor: s.color,
                border: "3px solid #000000",
                boxSizing: "border-box",
              }}
            />
            <div
              style={{
                fontFamily: "sans-serif",
                fontSize: 22,
                color: TEXT.white,
                marginTop: 6,
              }}
            >
              {s.name}
            </div>
            <div
              style={{fontFamily: "sans-serif", fontSize: 18, color: "#cccccc"}}
            >
              {s.color}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ThemeContent: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: "#242424", padding: "180px 60px"}}>
      <SwatchRow title="money (semantic)" swatches={toSwatches(MONEY)} />
      <SwatchRow title="environments" swatches={toSwatches(ENV)} />
      <SwatchRow
        title="character"
        swatches={toSwatches({head: CHARACTER.head, line: CHARACTER.line})}
      />

      <div
        style={{
          fontFamily: "sans-serif",
          fontSize: 28,
          color: TEXT.white,
          marginBottom: 12,
        }}
      >
        stroke widths: body {STROKE.body}, head {STROKE.head}, prop{" "}
        {STROKE.prop}, detail {STROKE.detail}
      </div>

      <div style={{marginTop: 40, ...labelStyle}}>rule 3: $5 / day</div>

      <div
        style={{
          marginTop: 60,
          padding: 30,
          backgroundColor: ENV.vault,
          ...captionStyle,
        }}
      >
        If you save five dollars every day
      </div>
    </AbsoluteFill>
  );
};

export const ThemeTest: React.FC = () => {
  return (
    <Stage>
      <ThemeContent />
    </Stage>
  );
};
