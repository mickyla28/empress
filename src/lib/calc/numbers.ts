// Ported from tools/numerology.py (rules in CLAUDE.md).
const MASTER = [11, 22, 33];
export const RWS = ["The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor", "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit", "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance", "The Devil", "The Tower", "The Star", "The Moon", "The Sun", "Judgement", "The World"];
export const MARSEILLE = RWS.map((n, i) => (i === 8 ? "Justice" : i === 11 ? "Strength" : n));
export const arcanaName = (n: number, sys: "marseille" | "rws") => (sys === "marseille" ? MARSEILLE : RWS)[n % 22];

const digits = (n: number) => String(n).split("").reduce((a, c) => a + Number(c), 0);
export const reduce = (n: number, keepMaster = true) => { while (n > 9 && !(keepMaster && MASTER.includes(n))) n = digits(n); return n; };
const arcana = (n: number) => { while (n > 22) n = digits(n); return n; };
const val = (c: string) => (c.charCodeAt(0) - 65) % 9 + 1;

export function nameNumbers(name: string) {
  const words = name.normalize("NFD").replace(/[^A-Za-z\s]/g, "").toUpperCase().split(/\s+/).filter(Boolean);
  const sum = (pick: (c: string) => boolean) => reduce(words.reduce((a, w) => a + reduce([...w].filter(pick).reduce((s, c) => s + val(c), 0)), 0));
  const vowel = (c: string) => "AEIOUY".includes(c); // Y counts as a vowel by default (approved rule)
  const present = new Set(words.join("").split("").map(val));
  return {
    expression: sum(() => true),
    soulUrge: sum(vowel),
    personality: sum((c) => !vowel(c)),
    karmicLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !present.has(n)),
  };
}

export function dateNumbers(date: string, year = new Date().getFullYear()) {
  const [y, m, d] = date.split("-").map(Number);
  return {
    lifePath: reduce(reduce(m) + reduce(d) + reduce(y)),
    birthday: reduce(d),
    karmicDebtDay: [13, 14, 16, 19].includes(d) ? d : null,
    personalYear: { year, value: reduce(reduce(m) + reduce(d) + reduce(year), false) },
  };
}

export function matrix(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const A = arcana(d), B = arcana(m), C = arcana(digits(y)), D = arcana(A + B + C), E = arcana(A + B + C + D);
  return { A, B, C, D, E };
}

export function birthCards(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  let n = digits(y + m + d);
  while (n > 21) n = digits(n);
  const cards = [n];
  while (cards[cards.length - 1] > 9) cards.push(digits(cards[cards.length - 1]));
  return cards;
}

// Full Destiny Matrix (Ladini octagram). Same A–E as matrix(); every other point is a sum of two
// points, reduced to 1–22. Corners: F = A+B, G = B+C, H = C+D, I = D+A. On each line from an outer
// point X to the center: X2 = X + E (inner), X1 = X + X2 (middle). Love/money line: K = C2 + D2,
// money = C2 + K, love = D2 + K. Heart line (for the chakra chart): A3 = A2 + E, B3 = B2 + E. Secondary points vary between schools; A–E don't.
export type MatrixKey =
  | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I"
  | `${"A" | "B" | "C" | "D" | "F" | "G" | "H" | "I"}${1 | 2}`
  | "A3" | "B3" | "K" | "money" | "love";
export type FullMatrix = {
  points: Record<MatrixKey, number>;
  purposes: { sky: number; earth: number; personal: number; male: number; female: number; social: number; spiritual: number; planetary: number };
  ages: { age: number; value: number; point: MatrixKey | null }[];
};

export function fullMatrix(date: string): FullMatrix {
  const { A, B, C, D, E } = matrix(date);
  const p = { A, B, C, D, E, F: arcana(A + B), G: arcana(B + C), H: arcana(C + D), I: arcana(D + A) } as Record<MatrixKey, number>;
  for (const k of ["A", "B", "C", "D", "F", "G", "H", "I"] as const) {
    p[`${k}2`] = arcana(p[k] + E);
    p[`${k}1`] = arcana(p[k] + p[`${k}2`]);
  }
  p.A3 = arcana(p.A2 + E);
  p.B3 = arcana(p.B2 + E);
  p.K = arcana(p.C2 + p.D2);
  p.money = arcana(p.C2 + p.K);
  p.love = arcana(p.D2 + p.K);
  const sky = arcana(B + D), earth = arcana(A + C), personal = arcana(sky + earth);
  const male = arcana(p.F + p.H), female = arcana(p.G + p.I), social = arcana(male + female);
  const spiritual = arcana(personal + social), planetary = arcana(social + spiritual);
  // Age line: clockwise from A (0) through F (10), B (20) ... I (70), back to A at 80.
  // Each decade splits in eighths: midpoint = start + end, quarters = endpoint + midpoint, eighths likewise.
  const ring = ["A", "F", "B", "G", "C", "H", "D", "I", "A"] as const;
  const ages: FullMatrix["ages"] = [];
  for (let i = 0; i < 8; i++) {
    const s = p[ring[i]], e = p[ring[i + 1]], m4 = arcana(s + e), m2 = arcana(s + m4), m6 = arcana(m4 + e);
    [s, arcana(s + m2), m2, arcana(m2 + m4), m4, arcana(m4 + m6), m6, arcana(m6 + e)].forEach((value, j) =>
      ages.push({ age: i * 10 + j * 1.25, value, point: j === 0 ? ring[i] : null }));
  }
  return { points: p, purposes: { sky, earth, personal, male, female, social, spiritual, planetary }, ages };
}
