/* eslint-disable react-hooks/purity */
import React, { JSX, useMemo } from "react";

// ==============================
// TYPES
// ==============================
interface StatItem {
  label: string;
  value: string;
  color: string;
}

// ==============================
// COLORS
// ==============================
const COLORS = {
  red: "#cc302f",
  black: "#1f2937",
  green: "#39b54a",
  darkBlueBg: "#0f172a",
  innerRingBg: "#374151",
  text: "#ffffff",
  bars: ["#dbe12c", "#df7f2a", "#d62e32", "#22c55e"],
};

// ==============================
// ROULETTE ORDER
// ==============================
const OUTER_NUMBERS: number[] = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14,
  31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];

const INNER_NUMBERS: (number | null)[] = [
  19, 9, 15, 10, 8, 10, 5, 13, 16, 12, 14, 12, 17, 14, 12, 9, 5, 8, 5, 12, 9, 12, 14, 13, 7, 20, 11,
  12, 12, 11, 19, 9, 15, 10, 8, 5, 4,
];

const RED_NUMBERS: number[] = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

// ==============================
// STATS — ORDER A
// ==============================
const STATS: StatItem[] = [
  { label: "ZERO", value: "2.7%", color: COLORS.green },
  { label: "RED", value: "48%", color: COLORS.red },
  { label: "BLACK", value: "49.3%", color: COLORS.black },
  { label: "LOW", value: "47.3%", color: "#232a26" },
  { label: "HIGH", value: "48.9%", color: "#232a26" },
  { label: "EVEN", value: "50.7%", color: "#232a26" },
  { label: "ODD", value: "45.4%", color: "#232a26" },
  { label: "1ST 12", value: "33.3%", color: "#232a26" },
  { label: "2ND 12", value: "32.5%", color: "#232a26" },
  { label: "3RD 12", value: "34.1%", color: "#232a26" },
  { label: "1ST COL", value: "33.7%", color: "#232a26" },
  { label: "2ND COL", value: "30.3%", color: "#232a26" },
  { label: "3RD COL", value: "32.1%", color: "#232a26" },
];

// ==============================
// HELPERS
// ==============================
const polar = (cx: number, cy: number, r: number, a: number) => {
  const ang = (a - 90) * (Math.PI / 180);
  return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
};

const sector = (
  x: number,
  y: number,
  innerR: number,
  outerR: number,
  start: number,
  end: number,
): string => {
  if (end < start) end += 360;
  const large = end - start > 180 ? 1 : 0;

  const sO = polar(x, y, outerR, end);
  const eO = polar(x, y, outerR, start);
  const sI = polar(x, y, innerR, end);
  const eI = polar(x, y, innerR, start);

  return `
    M ${sO.x} ${sO.y}
    A ${outerR} ${outerR} 0 ${large} 0 ${eO.x} ${eO.y}
    L ${eI.x} ${eI.y}
    A ${innerR} ${innerR} 0 ${large} 1 ${sI.x} ${sI.y}
    Z
  `;
};

// ==============================
// MAIN COMPONENT
// ==============================
export default function RouletteStatWheel(): JSX.Element {
  const size = 700;
  const center = size / 2;

  const OVERLAP = 0.25;

  const NUM_SEG = OUTER_NUMBERS.length;
  const SEG_ANGLE = 360 / NUM_SEG;
  const STAT_ANGLE = 360 / STATS.length;

  // Radii (no gaps)
  const labelOuter = size * 0.52;
  const labelInner = size * 0.47;

  const statOuter = labelInner;
  const statInner = size * 0.4;

  const numOuter = statInner;
  const numMid = size * 0.34;
  const numInner = size * 0.3;

  const barOuter = numInner;
  const barInner = size * 0.15;

  // Random bar activity
  const activity = useMemo(
    () =>
      OUTER_NUMBERS.map(() => ({
        height: 0.25 + Math.random() * 0.75,
        color: COLORS.bars[Math.floor(Math.random() * COLORS.bars.length)],
      })),
    [],
  );

  const getNumColor = (n: number) =>
    n === 0 ? COLORS.green : RED_NUMBERS.includes(n) ? COLORS.red : COLORS.black;

  // The border to apply everywhere
  const BORDER_COLOR = "#02346e";
  const BORDER_WIDTH = 2;

  return (
    <div className="relative z-10">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} overflow="visible">
        {/* ============================ */}
        {/* ROTATING GROUP */}
        {/* ============================ */}
        <g className="roulette-rotate">
          {/* LABEL RING */}
          {STATS.map((s, i) => {
            const start = i * STAT_ANGLE;
            const end = (i + 1) * STAT_ANGLE;
            const mid = start + STAT_ANGLE / 2;

            const pos = polar(center, center, (labelInner + labelOuter) / 2, mid);

            return (
              <g key={s.label}>
                <path
                  d={sector(center, center, labelInner, labelOuter, start - OVERLAP, end + OVERLAP)}
                  fill="#000"
                  stroke={BORDER_COLOR}
                  strokeWidth={BORDER_WIDTH}
                />
                <text
                  x={pos.x}
                  y={pos.y}
                  fill="white"
                  fontSize="20"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${mid}, ${pos.x}, ${pos.y})`}
                >
                  {s.label}
                </text>
              </g>
            );
          })}

          {/* VALUE RING */}
          {STATS.map((s, i) => {
            const start = i * STAT_ANGLE;
            const end = (i + 1) * STAT_ANGLE;
            const mid = start + STAT_ANGLE / 2;

            const pos = polar(center, center, (statInner + statOuter) / 2, mid);

            return (
              <g key={"v_" + s.label}>
                <path
                  d={sector(center, center, statInner, statOuter, start - OVERLAP, end + OVERLAP)}
                  fill={s.color}
                  stroke={BORDER_COLOR}
                  strokeWidth={BORDER_WIDTH}
                />
                <text
                  x={pos.x}
                  y={pos.y}
                  fill="white"
                  fontSize="20"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {s.value}
                </text>
              </g>
            );
          })}

          {/* OUTER NUMBER RING */}
          {OUTER_NUMBERS.map((num, i) => {
            const start = i * SEG_ANGLE;
            const end = (i + 1) * SEG_ANGLE;
            const mid = start + SEG_ANGLE / 2;

            const outerPos = polar(center, center, (numMid + numOuter) / 2, mid);
            const innerPos = polar(center, center, (numInner + numMid) / 2, mid);

            return (
              <g key={i}>
                {/* Outer colored pocket */}
                <path
                  d={sector(center, center, numMid, numOuter, start - OVERLAP, end + OVERLAP)}
                  fill={getNumColor(num)}
                  stroke={BORDER_COLOR}
                  strokeWidth={BORDER_WIDTH}
                />

                <text
                  x={outerPos.x}
                  y={outerPos.y}
                  fill="white"
                  fontSize="20"
                  fontWeight="bold"
                  textAnchor="middle"
                  transform={`rotate(${mid + 180}, ${outerPos.x}, ${outerPos.y})`}
                >
                  {num}
                </text>

                {/* Inner pocket */}
                <path
                  d={sector(center, center, numInner, numMid, start - OVERLAP, end + OVERLAP)}
                  fill={COLORS.innerRingBg}
                  stroke={BORDER_COLOR}
                  strokeWidth={BORDER_WIDTH}
                />

                {INNER_NUMBERS[i] !== null && (
                  <text
                    x={innerPos.x}
                    y={innerPos.y}
                    fill="#d1d5db"
                    fontSize="15"
                    textAnchor="middle"
                    transform={`rotate(${mid + 180}, ${innerPos.x}, ${innerPos.y})`}
                  >
                    {INNER_NUMBERS[i]}
                  </text>
                )}
              </g>
            );
          })}

          {/* ACTIVITY BAR RING BACKGROUND */}
          <path
            d={sector(center, center, barInner, barOuter, 0, 359.999)}
            fill="#181e2d" // background of full ring
            stroke={BORDER_COLOR}
            strokeWidth={BORDER_WIDTH}
          />

          {/* ACTIVITY BAR RING */}
          {activity.map((bar, i) => {
            const start = i * SEG_ANGLE;
            const end = (i + 1) * SEG_ANGLE;
            const top = barInner + (barOuter - barInner) * bar.height;

            return (
              <path
                key={`bar-${i}`}
                d={sector(center, center, barInner, top, start - OVERLAP, end + OVERLAP)}
                fill={bar.color}
                stroke={BORDER_COLOR}
                strokeWidth={BORDER_WIDTH}
              />
            );
          })}
        </g>
        <circle
          cx={center}
          cy={center}
          r={labelOuter + 5} // slightly outside outer ring
          fill="none"
          stroke="#0e3158"
          strokeOpacity={0.6}
          strokeWidth={20}
        />
        <circle
          cx={center}
          cy={center}
          r={labelOuter + 15}
          fill="none"
          stroke="#ffffff"
          strokeWidth={6}
          strokeOpacity={0.2}
        />
        {/* BLACK CENTER */}
        <circle cx={center} cy={center} r={barInner - 2} fill="#000" />
      </svg>
    </div>
  );
}
