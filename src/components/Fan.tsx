// Large black folding fan behind the hero, partly off screen, very low contrast (moodboard: Dark Zen / Dark Nouveau).
// Pleats alternate ink and charcoal; a faint oatmeal edge catches the lantern light. Decorative only.
const N = 28;
const R = 500, r = 120; // outer and inner radius
const CX = 520, CY = 540;
const pt = (rad: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(CX + rad * Math.cos(a)).toFixed(1), +(CY + rad * Math.sin(a)).toFixed(1)];
};

export default function Fan({ className = "" }: { className?: string }) {
  const start = -80, end = 80, step = (end - start) / N;
  const pleats = Array.from({ length: N }, (_, i) => {
    const a0 = start + i * step, a1 = a0 + step;
    const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
    return { d: `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 0 0 ${x3} ${y3} Z`, i };
  });
  const ribs = Array.from({ length: N + 1 }, (_, i) => {
    const a = start + i * step, [x, y] = pt(R + 6, a);
    return { x, y, i };
  });
  return (
    <svg className={`fan ${className}`} viewBox="0 0 1040 620" aria-hidden="true" focusable="false">
      {ribs.map((p) => <line key={p.i} x1={CX} y1={CY} x2={p.x} y2={p.y} stroke="#1F1C1D" strokeWidth={4} strokeLinecap="round" />)}
      {pleats.map((p) => <path key={p.i} d={p.d} fill={p.i % 2 ? "#1F1C1D" : "#0E0C0D"} stroke="#C9B8A3" strokeOpacity={0.07} strokeWidth={1} />)}
      <path d={`M${pt(R, start).join(" ")} A${R} ${R} 0 0 1 ${pt(R, end).join(" ")}`} fill="none" stroke="#C9B8A3" strokeOpacity={0.12} strokeWidth={1.5} />
      <circle cx={CX} cy={CY} r={14} fill="#1F1C1D" stroke="#C9B8A3" strokeOpacity={0.12} />
      {/* tassel */}
      <path d={`M${CX} ${CY + 14} C${CX - 6} ${CY + 40} ${CX + 8} ${CY + 52} ${CX} ${CY + 70}`} fill="none" stroke="#1F1C1D" strokeWidth={3} />
    </svg>
  );
}
