import IsoBlock from "@/components/IsoBlock";
import { ON_TOP, ON_WALL } from "@/components/iso";

// Isometric altar: three stacked slabs, the Empress card (III) standing on top,
// a moon orb with an orbit ring, and small floating blocks. Palette colours only.
export default function HeroArt() {
  const cardW = 64, cardH = 104, cx = 200, cy = 318;
  const x0 = cx - (0.866 * cardW) / 2, y0 = cy - (0.5 * cardW) / 2;
  return (
    <svg viewBox="0 0 400 540" className="hero-art" aria-hidden="true">
      <defs>
        <radialGradient id="orb" cx="38%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".45" stopColor="#9b6d7f" />
          <stop offset="1" stopColor="#161117" />
        </radialGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#9b6d7f" stopOpacity=".35" /><stop offset="1" stopColor="#9b6d7f" stopOpacity="0" /></radialGradient>
      </defs>

      <ellipse cx="200" cy="470" rx="170" ry="34" fill="url(#glow)" />
      <IsoBlock cx={200} cy={368} s={210} t={26} />
      <IsoBlock cx={200} cy={342} s={168} t={22} />
      <IsoBlock cx={200} cy={320} s={110} t={18} edgeOpacity={0.9} />
      <g transform={ON_TOP(200, 368)} fill="none" stroke="#9b6d7f" strokeOpacity=".35">
        <circle r="110" />
        <circle r="116" strokeDasharray="2 6" />
      </g>

      {/* Standing card, III */}
      <g>
        <polygon
          points={`${x0},${y0} ${x0 + 0.866 * cardW},${y0 + 0.5 * cardW} ${x0 + 0.866 * cardW},${y0 + 0.5 * cardW - cardH} ${x0},${y0 - cardH}`}
          fill="#161117" stroke="#9b6d7f" strokeWidth="1.5" strokeLinejoin="round"
        />
        <g transform={ON_WALL(x0, y0 - cardH)}>
          <rect x="6" y="6" width={cardW - 12} height={cardH - 12} rx="3" fill="none" stroke="#ffffff" strokeOpacity=".35" />
          <text x={cardW / 2} y="34" textAnchor="middle" fontSize="17" fill="#ffffff" style={{ fontFamily: "var(--head)" }}>III</text>
          <path d={`M${cardW / 2} 48l9 16-9 16-9-16Z`} fill="#9b6d7f" />
          <text x={cardW / 2} y="94" textAnchor="middle" fontSize="12" fill="#9b6d7f">女帝</text>
        </g>
      </g>

      {/* Orb and orbit */}
      <g className="float">
        <ellipse cx="200" cy="150" rx="96" ry="55" fill="none" stroke="#9b6d7f" strokeOpacity=".5" />
        <circle cx="200" cy="150" r="50" fill="url(#orb)" />
        <path d="M104 150a96 55 0 0 0 192 0" fill="none" stroke="#ffffff" strokeOpacity=".5" />
        <circle cx="290" cy="170" r="4" fill="#ffffff" />
      </g>

      <IsoBlock className="float b" cx={72} cy={250} s={30} t={30} edgeOpacity={0.8} />
      <IsoBlock className="float c" cx={334} cy={232} s={22} t={22} edgeOpacity={0.8} />
      <IsoBlock className="float" cx={312} cy={92} s={16} t={16} edgeOpacity={0.6} />

      <g fill="#ffffff"><circle cx="70" cy="80" r="1.6" opacity=".7" /><circle cx="128" cy="40" r="1.2" opacity=".5" /><circle cx="356" cy="150" r="1.4" opacity=".6" /><circle cx="40" cy="190" r="1" opacity=".5" /></g>
      <text x="200" y="532" textAnchor="middle" fontSize="26" fill="#9b6d7f" letterSpacing="2">女帝 · The Empress</text>
    </svg>
  );
}
