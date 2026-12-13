import ArchMark from "@/components/ArchMark";
import Link from "next/link";
import HeroArt from "@/components/HeroArt";

const SYSTEMS = [
  ["星", "Astrology", "Your full birth chart: Big 3, houses, nodes, stelliums, both house systems."],
  ["数", "Numerology", "Life Path, Expression, Soul Urge, karmic lessons and your personal year."],
  ["阵", "Destiny Matrix", "Your 22 arcana map: talents, money, love, karmic task and center."],
  ["爱", "Compatibility", "Two charts read together: what flows, what's tricky, your roles."],
];

export default function Landing() {
  return (
    <main>
      <header className="wrap hero">
        <div>
          <p className="label">Stars · Numbers · Arcana</p>
          <div className="wordmark">
            <h1>Empress</h1>
            <span className="hanzi" aria-hidden="true">女帝</span>
          </div>
          <p className="script">ancient grace, quiet power</p>
          <p className="lede">Your stars, numbers and arcana, read together in one quiet place.</p>
          <div className="row">
            <Link className="btn fill" href="/start">Start a reading</Link>
            <Link className="btn" href="/login">Sign in</Link>
          </div>
        </div>
        <div className="art"><HeroArt /></div>
      </header>

      <section className="band light">
        <div className="wrap">
          <div className="sh">
            <span className="k" aria-hidden="true">道</span>
            <div>
              <p className="label">01 · How it works</p>
              <h2>One profile, every system</h2>
            </div>
          </div>
          <p className="lede">Enter your birth date and place, no account needed. Empress reads you through each tradition and shows where they agree. Sign in only if you want to save it.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sh">
            <span className="k" aria-hidden="true">星</span>
            <div>
              <p className="label">02 · Readings</p>
              <h2>What you&apos;ll see</h2>
            </div>
          </div>
          <ul className="sgrid">
            {SYSTEMS.map(([k, t, d]) => (
              <li key={t} className="card arch">
                <ArchMark char={k} />
                <h3>{t}</h3>
                <p className="muted small">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
