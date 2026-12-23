import { arcanaName, reduce } from "@/lib/calc/numbers";
import { ARCANA, KARMIC_DEBT, NUMBER, NUMBER_DEEP } from "@/lib/meanings";

// One page per number: 1 to 22 (the Major Arcana range used by the Destiny Matrix) plus master number 33.
export const NUMBERS = [...Array.from({ length: 22 }, (_, i) => i + 1), 33];
const MASTER = [11, 22, 33];

export function numberInfo(n: number) {
  const core = n <= 9 || MASTER.includes(n);
  const reduced = core ? n : reduce(n);
  const rws = n <= 21 ? arcanaName(n, "rws") : null; // tarot cards go 0–21
  const matrix = n <= 22 ? arcanaName(n, "marseille") : null; // matrix energies 1–22; 22 = The Fool
  return {
    n, core, reduced, master: MASTER.includes(n),
    numerology: NUMBER[reduced], deep: NUMBER_DEEP[reduced],
    karmicDebt: KARMIC_DEBT[n] ?? null,
    lifePath: core,
    rws, rwsText: rws ? ARCANA[rws] : null,
    matrix, matrixText: matrix ? ARCANA[matrix] : null,
    numberingDiffers: rws !== null && matrix !== null && rws !== matrix,
  };
}
