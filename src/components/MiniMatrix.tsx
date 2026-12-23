import type { FullMatrix, MatrixKey } from "@/lib/calc/numbers";
import { CHAKRA, CHAKRA_OF } from "@/lib/chakra";

// Small, label-free Destiny Matrix for profile cards: the two squares, chakra-coloured points on the
// A and B lines and C, D; other points as faint ivory dots. Same shape for everyone: decorative, the card
// states the numbers.
const H = Math.SQRT1_2, c = 60, R = 46;
const DIR: Record<string, [number, number]> = { A: [-1, 0], B: [0, -1], C: [1, 0], D: [0, 1], F: [-H, -H], G: [H, -H], H: [H, H], I: [-H, H] };
const at = (k: string, f: number) => [c + DIR[k][0] * R * f, c + DIR[k][1] * R * f] as const;
const POS: Partial<Record<MatrixKey, readonly [number, number]>> = { E: [c, c], A3: at("A", 0.38), B3: at("B", 0.38) };
for (const k of Object.keys(DIR)) { POS[k as MatrixKey] = at(k, 1); POS[`${k}1` as MatrixKey] = at(k, 0.78); POS[`${k}2` as MatrixKey] = at(k, 0.58); }
const pts = (ks: string[]) => ks.map((k) => POS[k as MatrixKey]!.join(",")).join(" ");

export default function MiniMatrix() {
  return (
    <svg className="mini-mx" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#C9B8A3" strokeOpacity={0.3}>
        <polygon points={pts(["A", "B", "C", "D"])} />
        <polygon points={pts(["F", "G", "H", "I"])} />
      </g>
      {(Object.keys(POS) as MatrixKey[]).filter((k) => !CHAKRA_OF[k]).map((k) => (
        <circle key={k} cx={POS[k]![0]} cy={POS[k]![1]} r={k.length === 1 ? 3.5 : 2} fill="none" stroke="#E8E0D2" strokeOpacity={0.5} />
      ))}
      {CHAKRA.flatMap((ch) => [...new Set([ch.phys, ch.energy])].map((k) => {
        const [x, y] = POS[k]!, big = k.length === 1;
        return <circle key={k} cx={x} cy={y} r={k === "E" ? 7 : big ? 5.5 : 3.6} fill={ch.color} />;
      }))}
    </svg>
  );
}

// "Main energy" for a profile card: the matrix center (E). E always sits on the solar plexus, so the card glow
// uses the first other chakra where the center number shows up again; solar plexus if it doesn't repeat.
export function mainChakra(m: FullMatrix) {
  const e = m.points.E;
  return CHAKRA.find((ch) => ch.phys !== "E" && (m.points[ch.phys] === e || m.points[ch.energy] === e)) ?? CHAKRA.find((ch) => ch.phys === "E")!;
}
