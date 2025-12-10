 
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from "react";
import RouletteStatWheel from "@/components/rouletteStat";
import RouletteTable from "@/components/rouletteTable";
import InfoBanner from "@/components/InfoBanner";
import LatestResults from "@/components/LastestResults";
import { cn } from "@/utils";
import { tableStates } from "@/constants";

// --- Main Component ---

export default function RouletteDrawScreen() {
  // <RouletteTable /> will receive this and animate
  // const tableStates = [
  //   { cells: [5, "RED", "1st 12"], info: { title: "SPLIT", subtitle: "SELECT RED & 1st 12", value: "18,00" } },
  //   { cells: [12, "BLACK", "2nd 12"], info: { title: "LINE", subtitle: "HIT BLACK OR 2nd 12", value: "12,00" } },
  //   { cells: [3, "EVEN"], info: { title: "EVEN", subtitle: "BET ONLY EVEN NUMBERS", value: "2,00" } },
  //   { cells: ["LOW", 1, 4, 7], info: { title: "LOW", subtitle: "PICK ANY LOW NUMBERS", value: "1,00" } },
  //   { cells: ["HIGH", 30, 33, 36], info: { title: "HIGH", subtitle: "TARGET HIGH NUMBERS", value: "1,00" } },
  // ];

  const [stateIndex, setStateIndex] = useState(0);

  const [info, setInfo] = useState({
    title: "SPLIT",
    subtitle: "PICK ANY 2 JOINING NUMBERS",
    value: "18,00",
  });

  // 🧠 Currently active table highlights
  const activeCells = tableStates[stateIndex].cells;

  // 🔄 Change highlight + InfoBanner text every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStateIndex((prev) => {
        const nextIndex = (prev + 1) % tableStates.length;
        setInfo(tableStates[nextIndex].info); // ← Update InfoBanner text
        return nextIndex;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Dummy original UI data
  const jackpotAmount = 434.6;

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden">
      {/* HEADER */}
      <div className="flex flex-[10] flex-col items-center justify-center bg-[#1d272f] text-white">
        <div className="text-left leading-tight">
          <div className="text-lg font-semibold tracking-wide">AMERICAN</div>
          <div className="text-lg font-semibold tracking-wide">ROULETTE</div>
        </div>

        <div className="flex items-center justify-center text-base font-medium tracking-wider opacity-90">
          - FACILITE PARYAJ -
          <div className="mt-2">
            <button
              type="button"
              onClick={() => (window.location.href = "/draw")}
              className="ml-4 rounded bg-white px-3 py-1 font-semibold text-[#1d272f] transition hover:opacity-90"
              aria-label="Go to draw"
            >
              Draw
            </button>
          </div>
        </div>
      </div>

      {/* TABLE + WHEEL */}
      <div className="flex flex-[60] items-end justify-start bg-[#259599] pt-4 lg:pl-2">
        <div className="flex h-full w-8/12 items-start justify-start">
          {/* 🔥 ACTIVE CELLS CHANGE AUTOMATICALLY */}
          <RouletteTable activeCells={activeCells} />
        </div>
      </div>

      {/* INFO BAR */}
      <div className="flex-[20] bg-[#104d52]">
        <div className="flex h-full w-8/12 items-start justify-start">
          <InfoBanner title={info.title} subtitle={info.subtitle} value={info.value} />
        </div>
      </div>

      {/* LAST RESULTS */}
      <div className="flex-[10] bg-[#259599]">
        <div className="flex h-full w-10/12 items-center justify-center">
          <LatestResults />
        </div>
      </div>

      {/* FLOATING WHEEL */}
      <div className="absolute top-5 left-245 z-5000 h-full w-full overflow-visible">
        <RouletteStatWheel />
      </div>
    </div>
  );
}
