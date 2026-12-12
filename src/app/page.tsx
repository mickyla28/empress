import IsoTile from "@/components/IsoTile";
import Link from "next/link";
import HeroArt from "@/components/HeroArt";

const SYSTEMS = [
  ["星", "Astrology", "Your full birth chart: Big 3, houses, nodes, stelliums, both house systems."],
  ["数", "Numerology", "Life Path, Expression, Soul Urge, karmic lessons and your personal year."],
  ["阵", "Destiny Matrix", "Your 22 arcana map: talents, money, love, karmic task and center."],
  ["牌", "Tarot", "All 78 cards, your birth cards and spreads."],
  ["爱", "Compatibility", "Two charts read together: what flows, what's tricky, your roles."],
  ["愿", "Manifestation", "Moon intentions, 369, scripting and a journal of what came true."],
];

export default function Landing() {
  return (
    <main>
      <header className="wrap hero">
        <div>
          <div className="top">
            <div className="vcol" aria-hidden="true">星 · 数 · 运 · 爱</div>
            <div>
              <div className="kanji" aria-hidden="true">女帝 · 三</div>
              <h1 className="brush">Empress</h1>
              <span className="seal" aria-hidden="true">女帝</span>
            </div>
          </div>
          <p className="lede">Your stars, numbers and arcana, read together in one quiet place.</p>
          <div className="row">
            <Link className="btn fill" href="/start">Start a reading</Link>
            <Link className="btn" href="/login">Sign in to your profiles</Link>
          </div>
        </div>
        <div className="art"><HeroArt /></div>
      </header>

      <section className="band">
        <div className="wrap">
          <div className="sh">
            <span className="k" aria-hidden="true">道</span>
            <h2>One profile, every system</h2>
          </div>
          <p className="lede">Enter your birth date and place, no account needed. Empress reads you through each tradition, then connects them into one picture of your purpose, love and career. Sign in only if you want to save it.</p>
          <ul className="sgrid">
            {SYSTEMS.map(([k, t, d]) => (
              <li key={t} className="card">
                <IsoTile char={k} />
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
