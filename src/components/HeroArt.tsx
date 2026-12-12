export default function HeroArt() {
  return (
    <svg viewBox="0 0 400 560" className="hero-art" aria-hidden="true">
      <defs>
        <radialGradient id="moon" cx="50%" cy="45%"><stop offset="0" stopColor="#E8E2D6" /><stop offset="1" stopColor="#B8A99A" /></radialGradient>
        <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1f22" /><stop offset="1" stopColor="#0F0F0D" /></linearGradient>
      </defs>
      <path d="M40 540V200C40 100 110 30 200 30S360 100 360 200V540Z" fill="url(#mist)" stroke="#8C877F" strokeWidth="1.5" />
      <path d="M58 530V204C58 114 122 50 200 50S342 114 342 204V530Z" fill="none" stroke="#8C877F" strokeOpacity=".45" />
      <circle cx="200" cy="170" r="62" fill="url(#moon)" opacity=".92" />
      <circle cx="224" cy="158" r="56" fill="#231a1d" opacity=".9" />
      <path d="M122 228a80 80 0 1 1 150 22" fill="none" stroke="#B8909A" strokeWidth="7" strokeLinecap="round" opacity=".55" />
      <path d="M58 420l60-70 40 40 50-80 60 70 30-30 44 60V530H58Z" fill="#1c1b19" stroke="#4A4743" />
      <path d="M58 450l70-40 50 30 60-50 60 40 44-20V530H58Z" fill="#141412" opacity=".9" />
      <g className="smoke" fill="none" stroke="#E8E2D6" strokeOpacity=".35" strokeWidth="1.4">
        <path d="M200 380c-18-30 20-40 0-72s18-40 4-70" />
        <path d="M212 384c10-26-16-36 4-62s-6-36 10-58" />
      </g>
      <g transform="translate(200 430)">
        <path d="M0-42C14-26 16-6 0 10-16-6-14-26 0-42Z" fill="#B8909A" />
        <path d="M0 10C-10-8-30-22-48-20-40 0-22 12 0 10Z" fill="#7D5560" />
        <path d="M0 10C10-8 30-22 48-20 40 0 22 12 0 10Z" fill="#7D5560" />
        <path d="M0 10C-22 2-50 0-66 10-48 22-20 20 0 10Z" fill="#5E1F22" opacity=".9" />
        <path d="M0 10C22 2 50 0 66 10 48 22 20 20 0 10Z" fill="#5E1F22" opacity=".9" />
        <ellipse cx="0" cy="22" rx="92" ry="6" fill="#56603F" opacity=".6" />
      </g>
      <g fill="#E8E2D6" opacity=".7"><circle cx="200" cy="18" r="3" /><circle cx="96" cy="120" r="1.6" /><circle cx="310" cy="110" r="1.6" /><circle cx="290" cy="260" r="1.2" /><circle cx="110" cy="270" r="1.2" /></g>
      <text x="200" y="514" textAnchor="middle" className="brush" fontSize="30" fill="#B8909A" letterSpacing="2">女帝 · The Empress</text>
    </svg>
  );
}
