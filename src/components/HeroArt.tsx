// Dark Nouveau stained-glass window (Shan, 2026-12-24). Pewter leading, emerald / plum / oxblood glass lit
// from inside, moon phases around the arch, lilies and whiplash curves, and a slowly turning Destiny Matrix
// wheel in the middle. All motion is CSS (globals.css, "Hero window") and stops under prefers-reduced-motion.
// Gradients and glows are allowed here only: this is the one place the brand's "no glow" rule is lifted.

const PEWTER = "#A7A9AC";
const C = { x: 300, y: 430 }; // wheel center
const RING = 160; // where the 22 numbers sit (offset half a step so none lands on a node)

// Point on a circle, 0° = top, clockwise.
const at = (r: number, deg: number, c = C) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: +(c.x + r * Math.cos(a)).toFixed(2), y: +(c.y + r * Math.sin(a)).toFixed(2) };
};
const poly = (r: number, offset: number) => [0, 90, 180, 270].map((d) => at(r, d + offset)).map((p) => `${p.x},${p.y}`).join(" ");

// Moon phases along the arch band: new (low left) → full (top) → new (low right).
const BAND = { x: 300, y: 330 }, BAND_R = 246;
const PHASES = [-90, -67.5, -45, -22.5, 0, 22.5, 45, 67.5, 90];

function Moon({ deg, i }: { deg: number; i: number }) {
  const p = at(BAND_R, deg, BAND);
  const lit = 1 - Math.abs(i - 4) / 4; // 0 = new moon at the ends, 1 = full at the top
  const off = (i < 4 ? -1 : 1) * 23 * lit; // the shadow disc slides away as the moon fills
  return (
    <g clipPath={`url(#c-moon${i})`}>
      <clipPath id={`c-moon${i}`}><circle cx={p.x} cy={p.y} r={11} /></clipPath>
      <circle cx={p.x} cy={p.y} r={11} fill="#E7E3EA" opacity={0.92} />
      {i !== 4 && <circle cx={p.x + off} cy={p.y} r={11.5} fill="#2A1428" />}
      <circle cx={p.x} cy={p.y} r={11} fill="none" stroke={PEWTER} strokeWidth={3} />
    </g>
  );
}

function Star({ x, y, s = 1, cls = "" }: { x: number; y: number; s?: number; cls?: string }) {
  return (
    <path className={cls} transform={`translate(${x} ${y}) scale(${s})`} d="M0-9 L2-2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2-2 Z" fill="#EDE6F0" opacity={0.85} />
  );
}

function Lily({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PEWTER} strokeWidth={3} strokeLinejoin="round">
      <path d="M0 0 V110" fill="none" />
      <path d="M0 70 C-18 60 -34 66 -40 84 C-24 86 -10 80 0 70 Z" fill="url(#g-emerald)" />
      <path d="M0 50 C18 40 34 46 40 64 C24 66 10 60 0 50 Z" fill="url(#g-emerald)" />
      <path d="M0 0 C-22 -14 -34 -40 -20 -62 C-8 -44 -2 -22 0 0 Z" fill="url(#g-lily)" />
      <path d="M0 0 C22 -14 34 -40 20 -62 C8 -44 2 -22 0 0 Z" fill="url(#g-lily)" />
      <path d="M0 0 C-10 -26 -8 -52 0 -74 C8 -52 10 -26 0 0 Z" fill="url(#g-lily)" />
    </g>
  );
}

export default function HeroArt() {
  const nums = Array.from({ length: 22 }, (_, i) => ({ n: i + 1, ...at(RING, ((i + 0.5) * 360) / 22) }));
  const nodes = Array.from({ length: 8 }, (_, i) => ({ i, ...at(140, i * 45) }));
  const rays = Array.from({ length: 36 }, (_, i) => at(470, i * 10));
  const beads = Array.from({ length: 31 }, (_, i) => at(234, -90 + i * 6, BAND));
  return (
    <svg viewBox="0 0 600 880" className="hero-art window" role="img" aria-label="A stained-glass arch window with a Destiny Matrix wheel at its center">
      <defs>
        <radialGradient id="g-window" cx="50%" cy="48%" r="65%">
          <stop offset="0" stopColor="#3C9A7E" />
          <stop offset=".35" stopColor="#1F5C4A" />
          <stop offset="1" stopColor="#0A241C" />
        </radialGradient>
        <linearGradient id="g-plum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A4171" />
          <stop offset=".5" stopColor="#4A2545" />
          <stop offset="1" stopColor="#1E0C1B" />
        </linearGradient>
        <linearGradient id="g-plum-band" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5E2F57" />
          <stop offset="1" stopColor="#2A1428" />
        </linearGradient>
        <linearGradient id="g-ox" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8E2E2F" />
          <stop offset=".55" stopColor="#5C1A1B" />
          <stop offset="1" stopColor="#260909" />
        </linearGradient>
        <linearGradient id="g-emerald" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3E9B7F" />
          <stop offset="1" stopColor="#14402F" />
        </linearGradient>
        <linearGradient id="g-lily" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#B79AA8" />
          <stop offset="1" stopColor="#F1E9EE" />
        </linearGradient>
        <radialGradient id="g-wheel" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#5C1A1B" stopOpacity=".9" />
          <stop offset=".45" stopColor="#24101F" stopOpacity=".92" />
          <stop offset="1" stopColor="#0B1F18" stopOpacity=".95" />
        </radialGradient>
        <radialGradient id="g-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F3E7EE" stopOpacity=".55" />
          <stop offset="1" stopColor="#F3E7EE" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-shimmer" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="f-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
        <clipPath id="c-window"><path d="M78 860 V330 A222 222 0 0 1 522 330 V860 Z" /></clipPath>
      </defs>

      {/* Frame band: plum glass between the two pewter arches */}
      <path d="M30 862 V320 A270 270 0 0 1 570 320 V862 Z" fill="url(#g-plum-band)" />
      {PHASES.map((d, i) => <Moon key={d} deg={d} i={i} />)}
      {[380, 470, 560, 650, 740, 820].map((y) => (
        <g key={y}><Star x={54} y={y} s={0.9} /><Star x={546} y={y} s={0.9} /></g>
      ))}

      {/* Window glass */}
      <g clipPath="url(#c-window)">
        <rect x="78" y="100" width="444" height="770" fill="url(#g-window)" />
        <ellipse cx="300" cy="430" rx="210" ry="230" fill="url(#g-glow)" filter="url(#f-soft)" className="hw-breathe" />
        {/* Light rays from the wheel, like a sunburst in the glass */}
        {rays.map((r, i) => <line key={i} x1={C.x} y1={C.y} x2={r.x} y2={r.y} stroke={PEWTER} strokeWidth={i % 3 ? 1 : 2} strokeOpacity={i % 3 ? 0.22 : 0.4} />)}
        {/* Apex panel */}
        <path d="M215 125 C255 178 345 178 385 125 A222 222 0 0 0 215 125 Z" fill="url(#g-ox)" stroke={PEWTER} strokeWidth={4} />
        {/* Whiplash side panels */}
        <path d="M78 862 L78 400 C78 300 150 248 192 298 C232 348 148 420 168 520 C184 600 262 640 242 760 C236 800 222 840 216 862 Z" fill="url(#g-plum)" stroke={PEWTER} strokeWidth={5} strokeLinejoin="round" />
        <path d="M522 862 L522 400 C522 300 450 248 408 298 C368 348 452 420 432 520 C416 600 338 640 358 760 C364 800 378 840 384 862 Z" fill="url(#g-plum)" stroke={PEWTER} strokeWidth={5} strokeLinejoin="round" />
        {/* Extra came lines in the side panels */}
        <path d="M78 560 C110 540 140 560 160 600 M78 700 C120 680 170 700 205 740" fill="none" stroke={PEWTER} strokeWidth={3} />
        <path d="M522 560 C490 540 460 560 440 600 M522 700 C480 680 430 700 395 740" fill="none" stroke={PEWTER} strokeWidth={3} />
        {/* Oxblood base panel with the central lily */}
        <path d="M150 862 C196 748 404 748 450 862 Z" fill="url(#g-ox)" stroke={PEWTER} strokeWidth={5} />
        <Lily x={300} y={772} s={0.95} />
        <Lily x={118} y={790} s={0.6} />
        <Lily x={482} y={790} s={0.6} />
        {/* Stars in the side glass */}
        <Star x={120} y={360} s={0.8} cls="hw-twinkle" /><Star x={480} y={350} s={0.8} cls="hw-twinkle d2" />
        <Star x={104} y={470} s={0.55} cls="hw-twinkle d3" /><Star x={496} y={480} s={0.55} cls="hw-twinkle" />
        <Star x={300} y={150} s={0.7} cls="hw-twinkle d2" />
        {/* Drifting specks */}
        {[[150, 640], [440, 620], [250, 250], [360, 230], [200, 700], [410, 690]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.8} fill="#F4ECF2" className={`hw-drift d${i % 3}`} />
        ))}
        {/* Shimmer: a soft band of light sliding across the glass */}
        <rect x="-260" y="80" width="200" height="820" fill="url(#g-shimmer)" className="hw-shimmer" />
      </g>

      {/* Destiny Matrix wheel */}
      <g className="hw-spin">
        <circle cx={C.x} cy={C.y} r={176} fill="url(#g-wheel)" stroke={PEWTER} strokeWidth={6} />
        <circle cx={C.x} cy={C.y} r={140} fill="none" stroke={PEWTER} strokeWidth={2} />
        <polygon points={poly(140, 0)} fill="none" stroke={PEWTER} strokeWidth={2.5} />
        <polygon points={poly(140, 45)} fill="none" stroke={PEWTER} strokeWidth={2.5} />
        <circle cx={C.x} cy={C.y} r={64} fill="none" stroke={PEWTER} strokeWidth={2} />
        {[0, 45, 90, 135].map((d) => {
          const a = at(140, d), b = at(140, d + 180);
          return <line key={d} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={PEWTER} strokeWidth={1} strokeOpacity={0.55} />;
        })}
        {nodes.map((p) => (
          <circle key={p.i} cx={p.x} cy={p.y} r={11} fill={p.i % 2 ? "url(#g-emerald)" : "url(#g-ox)"} stroke={PEWTER} strokeWidth={2.5} />
        ))}
        <g filter="url(#f-glow)" className="hw-glow">
          {nums.map((p) => (
            <text key={p.n} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fontSize="15" fill="#F1E8EF" fontFamily="var(--display)">{p.n}</text>
          ))}
        </g>
      </g>
      {/* Center stays still: an eight-point star on oxblood */}
      <circle cx={C.x} cy={C.y} r={30} fill="url(#g-ox)" stroke={PEWTER} strokeWidth={3} />
      <g filter="url(#f-glow)"><Star x={C.x} y={C.y} s={1.9} /></g>

      {/* Pewter frame, drawn last so it sits on top */}
      <path d="M30 862 V320 A270 270 0 0 1 570 320 V862" fill="none" stroke={PEWTER} strokeWidth={9} strokeLinejoin="round" />
      <path d="M78 862 V330 A222 222 0 0 1 522 330 V862" fill="none" stroke={PEWTER} strokeWidth={6} />
      <path d="M42 862 V322 A258 258 0 0 1 558 322 V862" fill="none" stroke={PEWTER} strokeWidth={1.2} strokeOpacity={0.6} />
      {/* Pewter beading just outside the window */}
      {beads.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={2.6} fill={PEWTER} />)}
      {/* Whiplash curls at the foot of the frame */}
      <path d="M30 862 C30 820 60 800 78 830 M570 862 C570 820 540 800 522 830" fill="none" stroke={PEWTER} strokeWidth={4} strokeLinecap="round" />
      <line x1={14} y1={866} x2={586} y2={866} stroke={PEWTER} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
}
