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
