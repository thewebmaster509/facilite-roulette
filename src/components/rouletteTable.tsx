/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useMemo, useState } from "react";

const cn = (...classes: (string | undefined | false)[]) => classes.filter(Boolean).join(" ");

// ⚡ NEW smooth LIGHT-IN / LIGHT-OUT animation
const PulseStyle = () => (
  <style>{`
    @keyframes cellPulse {
      0% { filter: brightness(1); }
      50% { filter: brightness(2.25); }
      100% { filter: brightness(1); }
    }
    .animate-pulse-cell {
      animation: cellPulse 0.45s ease-in-out;
    }
  `}</style>
);

type SizeKeys = {
  base: number;
  xs: number;
  zero: number;
  heading: number;
};

type Props = {
  sizes?: Partial<SizeKeys>;
  activeCells?: (string | number)[];
};

const OUTSIDE_LABELS = [
  "RED",
  "BLACK",
  "EVEN",
  "ODD",
  "LOW",
  "HIGH",
  "1st 12",
  "2nd 12",
  "3rd 12",
  "1st col.",
  "2nd col.",
  "3rd col.",
];

const RouletteTable: React.FC<Props> = ({ sizes = {}, activeCells = [] }) => {
  const s: SizeKeys = {
    base: sizes.base ?? 30,
    xs: sizes.xs ?? 20,
    zero: sizes.zero ?? 15,
    heading: sizes.heading ?? 35,
  };

  // Tracks which cells should play animation
  const [flashMap, setFlashMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const newFlash: Record<string, boolean> = {};
    activeCells.forEach((c) => (newFlash[String(c)] = true));
    setFlashMap(newFlash);

    const timer = setTimeout(() => {
      setFlashMap({});
    }, 450);

    return () => clearTimeout(timer);
  }, [activeCells]);

  const isActive = (key: string | number) => activeCells.includes(key);

  const isOutside = activeCells.some((c) => OUTSIDE_LABELS.includes(String(c)));

  const betTitle = isOutside ? "OUTSIDE BETTINGS" : "INSIDE BETTINGS";

  const redNumbers = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

  const numberRows = [
    [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36],
    [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35],
    [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34],
  ];

  const styles = {
    containerBg: "bg-[#259599]",
    inactiveCellBg: "bg-transparent",
    inactiveCellText: "text-[#8bb1d6]",
    inactiveBorder: "border-[1.5px] border-[#74a1d5]",
    activeRedBg: "bg-[#d93838]",
    activeBlackBg: "bg-[#222]",
    activeText: "text-white",
    activeBorder: "border-[1.5px] border-white",
    zeroBg: "bg-[#31973f]",
    zeroText: "text-[#3cb8c9]",
    selectedButtonBorder: "border-2 border-white",
    cellBase: "flex items-center justify-center font-bold select-none transition-all py-6",
  };

  const getNumberCellStyle = (num: number) => {
    const active = isActive(num);
    const flash = flashMap[String(num)];

    const activeCls = cn(
      styles.cellBase,
      redNumbers.has(num) ? styles.activeRedBg : styles.activeBlackBg,
      styles.activeText,
      styles.activeBorder,
      "h-12",
    );

    const inactiveCls = cn(
      styles.cellBase,
      styles.inactiveCellBg,
      styles.inactiveCellText,
      styles.inactiveBorder,
      "h-12",
    );

    return cn(active ? activeCls : inactiveCls, flash && "animate-pulse-cell");
  };

  const getGenericButtonStyle = (label: string) => {
    const active = isActive(label);
    const flash = flashMap[label];

    const activeCls = cn(
      styles.cellBase,
      styles.inactiveCellBg,
      styles.activeText,
      styles.selectedButtonBorder,
      "h-12",
    );

    const inactiveCls = cn(
      styles.cellBase,
      styles.inactiveCellBg,
      styles.inactiveCellText,
      styles.inactiveBorder,
      "h-12",
    );

    return cn(active ? activeCls : inactiveCls, flash && "animate-pulse-cell");
  };

  return (
    <>
      <PulseStyle />

      <div
        className={cn(
          "mt-8 flex flex-[60] flex-col items-center justify-center p-6 font-sans",
          styles.containerBg,
        )}
      >
        <div className="w-full max-w-[900px]">
          <div className="grid grid-cols-[60px_repeat(12,1fr)_60px] gap-0">
            {/* 00 / 0 COLUMN */}
            <div className="row-span-3 grid grid-rows-2 border-[1.5px] border-white/20">
              <div
                className={cn(
                  styles.cellBase,
                  styles.zeroBg,
                  styles.zeroText,
                  isActive("00") && "animate-pulse-cell border-white",
                  "border-b-[1.5px] border-white/20",
                )}
                style={{ fontSize: s.zero }}
              >
                00
              </div>

              <div
                className={cn(
                  styles.cellBase,
                  styles.zeroBg,
                  styles.zeroText,
                  isActive("0") && "animate-pulse-cell border-white",
                )}
                style={{ fontSize: s.zero }}
              >
                0
              </div>
            </div>

            {/* NUMBER CELLS */}
            {numberRows.map((row, rowIndex) => (
              <React.Fragment key={rowIndex}>
                {row.map((num) => (
                  <div key={num} className={getNumberCellStyle(num)} style={{ fontSize: s.base }}>
                    {num}
                  </div>
                ))}

                <div
                  className={getGenericButtonStyle(
                    rowIndex === 0 ? "3rd col." : rowIndex === 1 ? "2nd col." : "1st col.",
                  )}
                  style={{ fontSize: s.xs }}
                >
                  {rowIndex === 0 ? "3rd col." : rowIndex === 1 ? "2nd col." : "1st col."}
                </div>
              </React.Fragment>
            ))}

            {/* DOZENS */}
            <div></div>

            {["1st 12", "2nd 12", "3rd 12"].map((label) => (
              <div
                key={label}
                className={cn(getGenericButtonStyle(label), "col-span-4")}
                style={{ fontSize: s.xs }}
              >
                {label}
              </div>
            ))}

            <div></div>

            {/* LOW/HIGH ROW */}
            <div></div>

            {["LOW", "EVEN", "RED", "BLACK", "ODD", "HIGH"].map((text, i) => (
              <div
                key={text}
                className={cn(getGenericButtonStyle(text), "col-span-2")}
                style={{ fontSize: s.xs }}
              >
                {text}
              </div>
            ))}

            <div></div>
          </div>
        </div>

        {/* 🔥 AUTO BET TYPE LABEL */}
        <p
          className="mt-5 w-full self-start text-left font-bold tracking-wider text-white"
          style={{ fontSize: s.heading }}
        >
          {betTitle}
        </p>
      </div>
    </>
  );
};

export default RouletteTable;
