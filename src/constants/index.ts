/*
Desc:
Purpose: To store reusable constants that can be used across your application.
Why: Avoid hardcoding values (e.g., API URLs, static text, colors, or
configuration values) directly in components or functions.
*/

// example:
export const API_BASE_URL = "https://api.your-api.com";
export const STORE_NAME = "Your Store-Name";
// Helper groups
const RED = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
const BLACK = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];
const LOW = Array.from({ length: 18 }, (_, i) => i + 1);
const HIGH = Array.from({ length: 18 }, (_, i) => i + 19);
const EVEN = Array.from({ length: 18 }, (_, i) => (i + 1) * 2);
const ODD = Array.from({ length: 18 }, (_, i) => i * 2 + 1);

// Dozens
const DOZ1 = Array.from({ length: 12 }, (_, i) => i + 1);
const DOZ2 = Array.from({ length: 12 }, (_, i) => i + 13);
const DOZ3 = Array.from({ length: 12 }, (_, i) => i + 25);

// Columns
const COL1 = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34];
const COL2 = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35];
const COL3 = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36];

export const tableStates = [
  // ====================================
  // 🔥 INSIDE BETTINGS BETS
  // ====================================

  {
    type: "INSIDE BETTINGS",
    cells: [5, 8],
    info: { title: "SPLIT", subtitle: "BET ON TWO ADJACENT NUMBERS", value: "17,00" },
  },

  {
    type: "INSIDE BETTINGS",
    cells: [12, 13, 14],
    info: { title: "STREET", subtitle: "BET ON THREE NUMBERS IN A ROW", value: "11,00" },
  },

  {
    type: "INSIDE BETTINGS",
    cells: [3, 4, 6, 7],
    info: { title: "CORNER", subtitle: "BET ON FOUR JOINED NUMBERS", value: "8,00" },
  },

  {
    type: "INSIDE BETTINGS",
    cells: [1, 2, 3, 4, 5, 6],
    info: { title: "LINE", subtitle: "BET ON SIX NUMBERS ACROSS TWO ROWS", value: "5,00" },
  },

  {
    type: "INSIDE BETTINGS",
    cells: [17],
    info: { title: "STRAIGHT UP", subtitle: "BET ON A SINGLE NUMBER", value: "35,00" },
  },

  {
    type: "INSIDE BETTINGS",
    cells: [0],
    info: { title: "STRAIGHT UP", subtitle: "BET ON A SINGLE NUMBER (0)", value: "35,00" },
  },

  // ====================================
  // 🌐 OUTSIDE BETTINGS BETS — NOW FULLY EXPANDED
  // ====================================

  {
    type: "OUTSIDE BETTINGS",
    cells: ["RED", ...RED],
    info: { title: "RED", subtitle: "BET ON ALL RED NUMBERS", value: "1,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["BLACK", ...BLACK],
    info: { title: "BLACK", subtitle: "BET ON ALL BLACK NUMBERS", value: "1,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["EVEN", ...EVEN],
    info: { title: "EVEN", subtitle: "BET ON ALL EVEN NUMBERS", value: "1,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["ODD", ...ODD],
    info: { title: "ODD", subtitle: "BET ON ALL ODD NUMBERS", value: "1,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["LOW", ...LOW],
    info: { title: "LOW", subtitle: "NUMBERS 1 TO 18", value: "1,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["HIGH", ...HIGH],
    info: { title: "HIGH", subtitle: "NUMBERS 19 TO 36", value: "1,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["1st 12", ...DOZ1],
    info: { title: "1ST DOZEN", subtitle: "NUMBERS 1 TO 12", value: "2,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["2nd 12", ...DOZ2],
    info: { title: "2ND DOZEN", subtitle: "NUMBERS 13 TO 24", value: "2,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["3rd 12", ...DOZ3],
    info: { title: "3RD DOZEN", subtitle: "NUMBERS 25 TO 36", value: "2,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["1st col.", ...COL1],
    info: { title: "1ST COLUMN", subtitle: "BET ON COLUMN 1 NUMBERS", value: "2,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["2nd col.", ...COL2],
    info: { title: "2ND COLUMN", subtitle: "BET ON COLUMN 2 NUMBERS", value: "2,00" },
  },

  {
    type: "OUTSIDE BETTINGS",
    cells: ["3rd col.", ...COL3],
    info: { title: "3RD COLUMN", subtitle: "BET ON COLUMN 3 NUMBERS", value: "2,00" },
  },
];
