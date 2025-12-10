import RouletteTable from "./rouletteTable";

/* eslint-disable @typescript-eslint/no-unused-vars */
export const ResultPanel = ({ winningNumber }: { winningNumber: number | string }) => {
  const num = Number(winningNumber);

  // Identify winning outside bets
  const redNumbers = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

  const isRed = redNumbers.has(num);
  const isBlack = num !== 0 && !isRed;

  const dozen =
    num >= 1 && num <= 12
      ? "1st 12"
      : num >= 13 && num <= 24
        ? "2nd 12"
        : num >= 25 && num <= 36
          ? "3rd 12"
          : null;

  const column =
    num === 0 ? null : num % 3 === 1 ? "1st col." : num % 3 === 2 ? "2nd col." : "3rd col.";

  const lowHigh = num >= 1 && num <= 18 ? "LOW" : num >= 19 && num <= 36 ? "HIGH" : null;

  const evenOdd = num !== 0 ? (num % 2 === 0 ? "EVEN" : "ODD") : null;

  const color = num === 0 ? "0" : isRed ? "RED" : "BLACK";

  // active cells to highlight in the table
  const activeCells = [num, color, dozen, column, lowHigh, evenOdd].filter(
    (v): v is string | number => v !== null && v !== undefined,
  );

  return (
    <div className="animate-slideDown fixed inset-0 z-[999999] flex items-center justify-center bg-black/80 px-10 py-10 backdrop-blur-md">
      <div className="flex w-full max-w-[1600px] gap-12 text-white">
        {/* LEFT SIDE */}
        <div className="flex flex-1 flex-col justify-center space-y-6">
          <h2 className="text-4xl font-light tracking-widest opacity-80">ROUND COMPLETED</h2>

          <h3 className="text-5xl font-extrabold tracking-wide text-yellow-400">WINNING NUMBER</h3>

          {/* BIG NUMBER BOX */}
          <div
            className="flex h-[240px] w-[240px] items-center justify-center rounded-lg shadow-2xl"
            style={{
              backgroundColor: num === 0 ? "#31973f" : isRed ? "#d93838" : "#222",
            }}
          >
            <span className="text-[140px] leading-none font-black text-white">{winningNumber}</span>
          </div>
        </div>

        {/* RIGHT SIDE — TABLE */}
        <div className="flex-[1.4] rounded-xl bg-black/40 p-6 shadow-2xl">
          <h3 className="mb-4 text-3xl font-bold tracking-wide">WINNING GAMES</h3>
          <div className="mb-4">
            <button
              type="button"
              onClick={() => {
                window.location.href = "/info";
              }}
              aria-label="Back to Info"
              className="inline-flex items-center gap-2 rounded-md bg-yellow-400 px-4 py-2 font-semibold text-black shadow transition hover:bg-yellow-300"
            >
              Back to Betting
            </button>
          </div>
          <p className="mb-6 text-lg opacity-80">TABLE BETTING</p>

          <RouletteTable
            sizes={{ base: 26, xs: 18, zero: 28, heading: 28 }}
            activeCells={activeCells}
          />
        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-100%); opacity: 0; }
          60% { transform: translateY(10%); opacity: 1; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slideDown {
          animation: slideDown 1.1s cubic-bezier(.16,.82,.48,1) forwards;
        }
      `}</style>
    </div>
  );
};
