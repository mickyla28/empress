import Link from "next/link";
import HeroArt from "@/components/HeroArt";

// What a reading actually contains, in plain words. A list, not a row of icon cards (docs/template.md).
const SYSTEMS = [
  ["星", "Astrology", "Your Sun, Moon and Rising, every planet by sign and house, your North Node story and birth moon phase. Shown in both Placidus and Whole Sign, because they often disagree."],
  ["数", "Numerology", "Life Path, Birthday, Expression, Soul Urge and Personality, plus karmic lessons and your personal year. Master numbers 11, 22 and 33 are kept."],
  ["阵", "Destiny Matrix", "Your 22 arcana map drawn as a wheel: the center, talents, money and love points, and an age line from 0 to 80."],
  ["爱", "Compatibility", "Two charts side by side: what flows easily, what's tricky with a concrete fix, and where you land in each other's lives."],
];

export default function Landing() {
  return (
    <main>
      <header className="wrap hero">
        <div>
          <h1 className="wordmark">Empress</h1>
          <svg className="whiplash" viewBox="0 0 320 28" aria-hidden="true">
            <path d="M2 14 C60 14 80 2 120 8 C150 13 140 24 160 24 C180 24 170 13 200 8 C240 2 260 14 318 14" />
            <circle cx="160" cy="24" r="3" />
          </svg>
          <p className="lede">Your stars, numbers and arcana, read together in one quiet place.</p>
          <div className="row">
            <Link className="btn fill" href="/start">Start a reading</Link>
            <Link className="btn" href="/compatibility">Compare two people</Link>
          </div>
        </div>
        <div className="art"><HeroArt /></div>
      </header>

      <section className="band light">
        <div className="wrap">
          <div className="sh">
            <span className="k" aria-hidden="true">道</span>
            <h2>One profile, every system</h2>
          </div>
          <p className="lede">Enter your birth date and place, no account needed. Empress reads you through each tradition and shows where they agree. Sign in only if you want to save it.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sh">
            <span className="k" aria-hidden="true">读</span>
            <h2>What&apos;s in a reading</h2>
          </div>
          <ol className="read-list">
            {SYSTEMS.map(([k, t, d]) => (
              <li key={t}>
                <span className="brush" aria-hidden="true">{k}</span>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </li>
            ))}
          </ol>
          <div className="row read-cta">
            <Link className="btn fill" href="/start">Start a reading</Link>
            <span className="hint">Takes about a minute. Birth time is optional.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
