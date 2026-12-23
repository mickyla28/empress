import Link from "next/link";
import HanziInk from "@/components/HanziInk";
import HeroIntro from "@/components/HeroIntro";
import Fan from "@/components/Fan";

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
      <header className="hero">
        <HeroIntro />
        <div className="mist" aria-hidden="true"><span /><i className="smoke" /></div>
        <Fan />
        <div className="wrap hero-in">
          <h1 className="wordmark intro i1">Empress</h1>
          <span className="hanzi" aria-hidden="true"><HanziInk /></span>
          <p className="script intro i2">the numbers already know.</p>
          <p className="lede intro i3">Your stars, numbers and arcana, read together in one quiet place.</p>
          <div className="row intro i4">
            <Link className="btn fill" href="/start">Start a reading</Link>
            <Link className="btn" href="/compatibility">Compare two people</Link>
          </div>
        </div>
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
