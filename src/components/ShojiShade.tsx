// Faint shoji window behind every page: warm light through paper panes, ink-black lattice, and a branch shadow
// that sways and drifts slowly (moodboard: Dark Zen). Fixed, behind all content, decorative only.
// Motion lives in globals.css ("Moodboard pass") and stops under prefers-reduced-motion.

// Small seeded random so the branch looks the same on server and client.
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

type Seg = { d: string; w: number };
type Leaf = { x: number; y: number; a: number; s: number };

function branch(): { segs: Seg[]; leaves: Leaf[] } {
  const rand = rng(7);
  const segs: Seg[] = [], leaves: Leaf[] = [];
  const grow = (x: number, y: number, ang: number, len: number, w: number, depth: number) => {
    if (depth === 0 || len < 18) return;
    const bend = (rand() - 0.5) * 0.6;
    const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
    const cx = x + Math.cos(ang + bend) * len * 0.55, cy = y + Math.sin(ang + bend) * len * 0.55;
    segs.push({ d: `M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, w });
    if (depth <= 3) {
      const n = 1 + Math.floor(rand() * 3);
      for (let i = 0; i < n; i++) {
        const t = rand();
        leaves.push({ x: x + (x1 - x) * t + (rand() - 0.5) * 30, y: y + (y1 - y) * t + (rand() - 0.5) * 30, a: rand() * 360, s: 0.7 + rand() * 0.7 });
      }
    }
    const kids = depth > 4 ? 2 : 2 + Math.floor(rand() * 2);
    for (let i = 0; i < kids; i++) {
      grow(x1, y1, ang + (rand() - 0.5) * 1.3, len * (0.62 + rand() * 0.15), Math.max(1.5, w * 0.62), depth - 1);
    }
  };
  grow(1240, 980, -2.35, 260, 22, 7);
  return { segs, leaves };
}

const B = branch();
const COLS = [0, 150, 300, 450, 600, 750, 900, 1050, 1200];
const ROWS = [0, 200, 400, 600, 800];

export default function ShojiShade() {
  return (
    <div className="shoji-shade" aria-hidden="true">
      <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="ss-fade" cx="72%" cy="34%" r="55%">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".75" stopColor="#fff" stopOpacity=".35" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="ss-mask"><rect width="1200" height="900" fill="url(#ss-fade)" /></mask>
          <filter id="ss-blur"><feGaussianBlur stdDeviation="2" /></filter>
        </defs>
        <g mask="url(#ss-mask)">
          <rect width="1200" height="900" fill="#C9B8A3" opacity=".032" />
          <g className="ss-branch" filter="url(#ss-blur)" fill="#0E0C0D" stroke="#0E0C0D" strokeLinecap="round">
            {B.segs.map((s, i) => <path key={i} d={s.d} fill="none" strokeWidth={s.w} />)}
            {B.leaves.map((l, i) => (
              <ellipse key={i} cx={l.x.toFixed(1)} cy={l.y.toFixed(1)} rx={9 * l.s} ry={3.5 * l.s} transform={`rotate(${l.a.toFixed(0)} ${l.x.toFixed(1)} ${l.y.toFixed(1)})`} stroke="none" />
            ))}
          </g>
          <g stroke="#0E0C0D" strokeWidth="5">
            {COLS.map((x) => <line key={`c${x}`} x1={x} y1={0} x2={x} y2={900} />)}
            {ROWS.map((y) => <line key={`r${y}`} x1={0} y1={y} x2={1200} y2={y} />)}
          </g>
        </g>
      </svg>
    </div>
  );
}
