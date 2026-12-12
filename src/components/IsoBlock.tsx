import { block } from "@/components/iso";

const FACE = { top: "#292d30", left: "#161117", right: "#09080b" };

export default function IsoBlock({ cx, cy, s, t, edge = "#9b6d7f", edgeOpacity = 0.55, top = FACE.top, className }: { cx: number; cy: number; s: number; t: number; edge?: string; edgeOpacity?: number; top?: string; className?: string }) {
  const b = block(cx, cy, s, t);
  return (
    <g className={className} stroke={edge} strokeOpacity={edgeOpacity} strokeWidth="1" strokeLinejoin="round">
      <polygon points={b.left} fill={FACE.left} />
      <polygon points={b.right} fill={FACE.right} />
      <polygon points={b.top} fill={top} />
    </g>
  );
}
