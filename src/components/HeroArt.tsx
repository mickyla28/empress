// Line-art arch gate (templates.md): silver hairlines on obsidian, the Empress card (III) as an
// arch card, a lotus, a crescent moon and a dragonfly. No fills except the card, no glows.
export default function HeroArt() {
  return (
    <svg viewBox="0 0 400 560" className="hero-art" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Gate */}
      <path d="M36 528V200a164 164 0 0 1 328 0v328" stroke="#A9A49C" />
      <path d="M56 528V204a144 144 0 0 1 288 0v324" stroke="#A9A49C" strokeOpacity=".45" />
      <path d="M20 528h360M8 544h384" stroke="#A9A49C" />

      {/* Crescent moon */}
      <path d="M200 92a30 30 0 1 0 0 60a24 24 0 1 1 0-60z" stroke="#B79AA8" strokeWidth="1.5" />

      {/* Dragonfly */}
      <g stroke="#A9A49C" strokeWidth="1.2">
        <path d="M296 170v52" />
        <circle cx="296" cy="166" r="3.5" />
        <ellipse cx="279" cy="178" rx="17" ry="5" transform="rotate(-14 279 178)" />
        <ellipse cx="313" cy="178" rx="17" ry="5" transform="rotate(14 313 178)" />
        <ellipse cx="281" cy="189" rx="15" ry="4.5" transform="rotate(10 281 189)" />
        <ellipse cx="311" cy="189" rx="15" ry="4.5" transform="rotate(-10 311 189)" />
      </g>

      {/* Empress card, arch-topped */}
      <path d="M136 486V262a64 64 0 0 1 128 0v224z" fill="#3E3239" stroke="#A9A49C" />
      <path d="M146 476V264a54 54 0 0 1 108 0v212z" stroke="#A9A49C" strokeOpacity=".4" />
      <text x="200" y="290" textAnchor="middle" fontSize="24" letterSpacing="4" fill="#EDE6D8" stroke="none" style={{ fontFamily: "var(--body)" }}>III</text>
      <path d="M176 302h48" stroke="#A9A49C" strokeOpacity=".6" />

      {/* Lotus */}
      <g stroke="#B79AA8" strokeWidth="1.5">
        <path d="M200 340c13 15 13 36 0 52c-13-16-13-37 0-52z" />
        <path d="M200 392c-17-8-30-24-33-44c17 4 29 20 33 44z" />
        <path d="M200 392c17-8 30-24 33-44c-17 4-29 20-33 44z" />
        <path d="M200 392c-22 0-40-8-50-20c18-2 36 6 50 20zM200 392c22 0 40-8 50-20c-18-2-36 6-50 20z" />
        <path d="M164 404h72" />
      </g>
      <text x="200" y="456" textAnchor="middle" fontSize="9" letterSpacing="2.4" fill="#A9A49C" stroke="none" style={{ fontFamily: "var(--ui)" }}>THE EMPRESS</text>
    </svg>
  );
}
