import Link from "next/link";
import HeroArt from "@/components/HeroArt";

const SYSTEMS = [
  ["星", "Astrology", "Your full birth chart: Big 3, houses, nodes, stelliums, both house systems."],
  ["数", "Numerology", "Life Path, Expression, Soul Urge, karmic lessons and your personal year."],
  ["阵", "Destiny Matrix", "Your 22 arcana map: talents, money, love, karmic task and center."],
  ["牌", "Tarot", "All 78 cards, your birth cards, a daily pull and spreads."],
  ["运", "Forecasts", "Your year ahead, eclipses and best months, on one timeline."],
  ["爱", "Compatibility", "Two charts read together: what flows, what's tricky, your roles."],
  ["愿", "Manifestation", "Moon intentions, 369, scripting and a journal of what came true."],
  ["禅", "Spirituality", "Moon calendar, angel numbers, chakras, crystals, meditation."],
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
            <Link className="btn fill" href="/signup">Begin your path</Link>
            <Link className="btn" href="/login">Sign in</Link>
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
          <p className="lede">Enter your birth details once. Empress reads you through each tradition, then connects them into one picture of your purpose, love, career and the year ahead.</p>
          <ul className="sgrid">
            {SYSTEMS.map(([k, t, d]) => (
              <li key={t} className="card">
                <span className="sk" aria-hidden="true">{k}</span>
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
