import type { MatrixKey } from "@/lib/calc/numbers";

// Chakra colours (Shan, 2026-12-24): muted jewel tones, used ONLY in Destiny Matrix charts (the wheel, the
// "Physical & Energy Body Chart" table and the mini matrix on profile cards), nowhere else on the site.
// Number ink per colour is picked for WCAG AA (ivory on violet 4.6, indigo 5.9, oxblood 5.7; ink on sky 7.0,
// sage 5.0, butter 11.1, orange 4.6). Sacral is #B9642F, a hair lighter than the asked #B5622E, which failed
// AA with both inks (3.4 / 4.4).
export const IVORY = "#E8E0D2", INK = "#0E0C0D";
export const CHAKRA = [
  { n: 7, name: "Sahasrara", en: "Crown", body: "head, brain, sleep", color: "#7B4F9E", ink: IVORY, phys: "A", energy: "B" },
  { n: 6, name: "Ajna", en: "Third eye", body: "eyes, brow, headaches", color: "#3E4F8F", ink: IVORY, phys: "A1", energy: "B1" },
  { n: 5, name: "Vishuddha", en: "Throat", body: "throat, neck, thyroid", color: "#6FA3B5", ink: INK, phys: "A2", energy: "B2" },
  { n: 4, name: "Anahata", en: "Heart", body: "heart, lungs, arms", color: "#5E8C61", ink: INK, phys: "A3", energy: "B3" },
  { n: 3, name: "Manipura", en: "Solar plexus", body: "stomach, digestion", color: "#D9C27A", ink: INK, phys: "E", energy: "E" },
  { n: 2, name: "Svadhisthana", en: "Sacral", body: "lower belly, hips", color: "#B9642F", ink: INK, phys: "C2", energy: "D2" },
  { n: 1, name: "Muladhara", en: "Root", body: "spine base, legs, bones", color: "#9E2A2B", ink: IVORY, phys: "C", energy: "D" },
] as const;
export type Chakra = (typeof CHAKRA)[number];
export const CHAKRA_OF = {} as Partial<Record<MatrixKey, Chakra>>;
for (const ch of CHAKRA) { CHAKRA_OF[ch.phys] = ch; CHAKRA_OF[ch.energy] = ch; }
