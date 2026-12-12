import IsoBlock from "@/components/IsoBlock";
import { ON_TOP } from "@/components/iso";

// Small isometric block with a brush character lying on its top face (decorative).
export default function IsoTile({ char }: { char: string }) {
  return (
    <svg viewBox="0 0 76 64" className="iso-tile" aria-hidden="true">
      <IsoBlock cx={38} cy={26} s={40} t={12} edgeOpacity={0.8} top="#9b6d7f" />
      <text transform={ON_TOP(38, 26)} textAnchor="middle" dominantBaseline="central" fontSize="26" fill="#09080b">{char}</text>
    </svg>
  );
}
