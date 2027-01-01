import ArchMark from "@/components/ArchMark";
import MatrixWheel from "@/components/MatrixWheel";
import SectionNav from "@/components/SectionNav";
import ShareCard from "@/components/ShareCard";
import type { Report } from "@/lib/report";
import { arcanaName } from "@/lib/calc/numbers";
import { energy, energyByCard } from "@/lib/energies";
import { ARCANA, BIG3, HOUSE, KARMIC_DEBT, MATRIX_POINT, MOON_PHASE, NODE_SIGN, NUMBER, NUMBER_ROLE, PLANET, SIGN } from "@/lib/meanings";

const ord = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;
const pos = (sign: string, deg: number) => `${sign} ${deg.toFixed(1)}°`;

function Section({ id, k, title, sub, children }: { id: string; k: string; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="rsec" id={id}>
      <div className="sh">
        <ArchMark char={k} />
        <div>
          <h2>{title}</h2>
          {sub && <p className="muted small">{sub}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

const firstName = (n: string | null) => { const w = n?.trim().split(/\s+/)[0] ?? ""; return w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ""; };

// The reading opens on its one wild accent: the matrix center in a tall arch, with a low oxblood glow
// (Shan picked option A, 2027-01-01). Birth details sit in one line under it.
type Open = { name: string | null; who: string; change: string; action?: React.ReactNode };
function Portal({ r, open }: { r: Report; open: Open }) {
  const e = r.matrix.E, first = firstName(open.name);
  return (
    <section className="portal" aria-label="Your matrix center">
      <p className="p-name">{open.name || "Your reading"}</p>
      <div className="p-arch">
        <p className="p-k">{first ? `${first}'s matrix center` : "Your matrix center"}</p>
        <p className="p-n">{e}</p>
        <p className="p-card">{arcanaName(e, "marseille")}</p>
        <p className="p-hook">{energy(e).hook}</p>
        <a className="p-more" href="#matrix">Read your matrix</a>
      </div>
      <p className="p-who">{open.who} · <a href={open.change}>Change</a></p>
      <div className="p-act">{open.action}<a className="btn" href="#share">Share your card</a></div>
    </section>
  );
}

export default function ReadingReport({ r, open }: { r: Report; open?: Open }) {
  const sun = r.placements.find((p) => p.body === "Sun")!;
  const moon = r.placements.find((p) => p.body === "Moon")!;
  const node = r.placements.find((p) => p.body === "Node")!;
  const n = r.numbers;

  const rws = r.birthCards.map((c) => arcanaName(c, "rws"));
  const word = (t: string) => t.split(":")[0].replace(/^The /, "");
  const glance = [
    { id: "big3", label: "Sun", value: sun.sign, note: SIGN[sun.sign].words },
    { id: "big3", label: "Moon", value: r.moonSigns.join(" or "), note: r.moonSigns.length > 1 ? "needs birth time" : SIGN[moon.sign].words },
    { id: "big3", label: "Rising", value: r.asc?.sign ?? "–", note: r.asc ? SIGN[r.asc.sign].words : "needs birth time" },
    { id: "numbers", label: "Life Path", value: String(n.lifePath), note: word(NUMBER[n.lifePath]) },
    { id: "node", label: "North Node", value: node.sign, note: "where you're growing" },
    { id: "cards", label: rws.length > 1 ? "Birth cards" : "Birth card", value: rws.join(" & "), note: "tarot" },
  ];

  return (
    <div className="report">
      {open && <Portal r={r} open={open} />}
      <section className="glance" aria-label="Your reading at a glance">
        <ul>
          {glance.map((g) => (
            <li key={g.label}>
              <a href={`#${g.id}`}>
                <span className="g-l">{g.label}</span>
                <span className="g-v">{g.value}</span>
                <span className="g-n">{g.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <SectionNav items={[
        { id: "big3", label: "Big 3" }, { id: "node", label: "North Node" }, { id: "placements", label: "Placements" },
        { id: "numbers", label: "Numerology" }, { id: "matrix", label: "Matrix" }, { id: "cards", label: "Birth cards" }, { id: "share", label: "Share" },
      ]} />

      <Section id="big3" k="星" title="Your Big 3" sub="The three placements that say the most about you.">
        <ul className="sgrid">
          <li className="card">
            <p className="eyebrow">Sun</p>
            <h3>{sun.sign}</h3>
            <p className="muted small">{BIG3.Sun}</p>
            <p>{SIGN[sun.sign].text}</p>
          </li>
          <li className="card">
            <p className="eyebrow">Moon</p>
            <h3>{r.moonSigns.join(" or ")}</h3>
            <p className="muted small">{BIG3.Moon}</p>
            {r.moonSigns.length > 1 ? (
              <p>The Moon changed sign on your birth day, so it depends on your birth time. Add it to know which.</p>
            ) : (
              <p>{SIGN[moon.sign].text}</p>
            )}
          </li>
          <li className="card">
            <p className="eyebrow">Rising</p>
            <h3>{r.asc ? r.asc.sign : "Needs birth time"}</h3>
            <p className="muted small">{BIG3.Rising}</p>
            {r.asc ? <p>{SIGN[r.asc.sign].text}</p> : <p>Your Rising sign changes about every two hours, so it needs an exact birth time.</p>}
          </li>
        </ul>
      </Section>

      <Section id="node" k="道" title={`North Node in ${node.sign}`} sub="Your direction of growth in this life (mean node).">
        <div className="card prose">
          <p>{NODE_SIGN[node.sign]}</p>
          {node.placidus && node.whole ? (
            node.placidus === node.whole ? (
              <p>It falls in your <strong>{ord(node.placidus)} house</strong>: growth comes through {HOUSE[node.placidus]}.</p>
            ) : (
              <p>
                The two house systems disagree here. In Placidus it falls in your <strong>{ord(node.placidus)} house</strong> ({HOUSE[node.placidus]}); in Whole Sign, your <strong>{ord(node.whole)} house</strong> ({HOUSE[node.whole]}). Read both: the theme often blends.
              </p>
            )
          ) : (
            <p className="muted">Add a birth time to see which life area (house) this growth happens in.</p>
          )}
        </div>
      </Section>

      <Section id="placements" k="宫" title="All placements" sub={r.timeKnown ? "Houses shown in both systems. Placidus is common in the West; Whole Sign is the older method." : "No birth time, so positions are for noon and houses aren't shown."}>
        <details className="fold">
          <summary><span>All planets and houses</span><span className="muted small">{r.placements.length + (r.asc ? 1 : 0) + (r.mc ? 1 : 0)} points, with what each one rules</span></summary>
        <div className="card table-wrap stack">
          <table>
            <thead>
              <tr><th scope="col">Planet</th><th scope="col">Position</th>{r.timeKnown && <><th scope="col">Placidus</th><th scope="col">Whole Sign</th></>}<th scope="col">Rules</th></tr>
            </thead>
            <tbody>
              {r.placements.map((p) => (
                <tr key={p.body}>
                  <th scope="row">{p.body === "Node" ? "North Node" : p.body}</th>
                  <td className="num">{p.body === "Moon" && r.moonSigns.length > 1 ? r.moonSigns.join(" or ") : pos(p.sign, p.deg)}</td>
                  {r.timeKnown && <><td data-label="Placidus">{p.placidus}</td><td data-label="Whole Sign">{p.whole}</td></>}
                  <td className="muted full">{PLANET[p.body]}</td>
                </tr>
              ))}
              {r.asc && <tr><th scope="row">Rising</th><td className="num">{pos(r.asc.sign, r.asc.deg)}</td><td data-label="Placidus">1</td><td data-label="Whole Sign">1</td><td className="muted full">outer style</td></tr>}
              {r.mc && <tr><th scope="row">Midheaven</th><td className="num">{pos(r.mc.sign, r.mc.deg)}</td><td data-label="Placidus">10</td><td data-label="Whole Sign">–</td><td className="muted full">career direction</td></tr>}
            </tbody>
          </table>
        </div>
        </details>
        <div className="sgrid two">
          <div className="card">
            <p className="eyebrow">Birth moon phase</p>
            <h3>{r.moonPhase}</h3>
            <p className="muted small">{MOON_PHASE[r.moonPhase]}</p>
          </div>
          <div className="card">
            <p className="eyebrow">Stelliums</p>
            {r.stelliums.length ? (
              r.stelliums.map((s) => (
                <p key={s.sign}>
                  <strong>{s.sign}:</strong> {s.bodies.join(", ")}.{" "}
                  {s.generational.length > 0 && <span className="muted small">{s.generational.join(" and ")} moves slowly and is shared by everyone born around then, so this one is weaker.</span>}
                </p>
              ))
            ) : (
              <p className="muted small">None. A stellium is three or more planets in one sign, which concentrates its energy.</p>
            )}
          </div>
        </div>
      </Section>

      <Section id="numbers" k="数" title="Numerology" sub="Pythagorean method. Master numbers 11, 22 and 33 are kept.">
        <div className="card table-wrap stack">
          <table>
            <tbody>
              <tr><th scope="row">Life Path</th><td className="num">{n.lifePath}</td><td className="full"><span className="muted small">{NUMBER_ROLE.lifePath}</span><br />{NUMBER[n.lifePath]}</td></tr>
              <tr><th scope="row">Birthday</th><td className="num">{n.birthday}</td><td className="full"><span className="muted small">{NUMBER_ROLE.birthday}</span><br />{NUMBER[n.birthday]}</td></tr>
              {n.name ? (
                <>
                  <tr><th scope="row">Expression</th><td className="num">{n.name.expression}</td><td className="full"><span className="muted small">{NUMBER_ROLE.expression}</span><br />{NUMBER[n.name.expression]}</td></tr>
                  <tr><th scope="row">Soul Urge</th><td className="num">{n.name.soulUrge}</td><td className="full"><span className="muted small">{NUMBER_ROLE.soulUrge}</span><br />{NUMBER[n.name.soulUrge]}</td></tr>
                  <tr><th scope="row">Personality</th><td className="num">{n.name.personality}</td><td className="full"><span className="muted small">{NUMBER_ROLE.personality}</span><br />{NUMBER[n.name.personality]}</td></tr>
                  {n.name.karmicLessons.length > 0 && <tr><th scope="row">Karmic lessons</th><td className="num">{n.name.karmicLessons.join(", ")}</td><td className="muted small full">Numbers missing from your name: qualities you're learning this lifetime.</td></tr>}
                </>
              ) : (
                <tr><th scope="row">Name numbers</th><td className="num">–</td><td className="muted small full">Add your full birth name to see Expression, Soul Urge and Personality.</td></tr>
              )}
              <tr><th scope="row">Personal Year {n.personalYear.year}</th><td className="num">{n.personalYear.value}</td><td className="full"><span className="muted small">{NUMBER_ROLE.personalYear}</span><br />{NUMBER[n.personalYear.value]}</td></tr>
              {n.karmicDebtDay && <tr><th scope="row">Karmic debt</th><td className="num">{n.karmicDebtDay}</td><td className="full">{KARMIC_DEBT[n.karmicDebtDay]}</td></tr>}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="matrix" k="阵" title="Destiny Matrix" sub="Ladini method. Uses Marseille numbering, where 8 is Justice and 11 is Strength.">
        <MatrixWheel m={r.matrixFull} birthDate={r.birthDate} />
        <h3 className="mx-h">The five main points</h3>
        <div className="card table-wrap stack">
          <table>
            <tbody>
              {(Object.keys(MATRIX_POINT) as (keyof typeof MATRIX_POINT)[]).map((k) => {
                const v = r.matrix[k], name = arcanaName(v, "marseille");
                return (
                  <tr key={k}>
                    <th scope="row">{MATRIX_POINT[k].label}<br /><span className="muted small">from {MATRIX_POINT[k].from}</span></th>
                    <td className="num">{v}</td>
                    <td className="full"><strong>{name}</strong><br /><span className="muted small">{MATRIX_POINT[k].text}</span><br /><span className="hook small">{energy(v).hook}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="cards" k="牌" title="Tarot birth cards" sub="Mary Greer method. Uses Rider-Waite numbering, where 8 is Strength and 11 is Justice.">
        <ul className="sgrid">
          {r.birthCards.map((c) => {
            const name = arcanaName(c, "rws");
            return (
              <li key={c} className="card">
                <p className="eyebrow">{c}</p>
                <h3>{name}</h3>
                <p className="hook small">{energyByCard(name)?.hook}</p>
                <p className="muted small">{ARCANA[name]}</p>
              </li>
            );
          })}
        </ul>
        {r.birthCards.length > 1 && <p className="muted small note">Your two cards work as a pair: the first is the outer expression, the second the inner root.</p>}
      </Section>

      <div id="share" className="share-anchor" />
      <ShareCard
        name={firstName(r.name)}
        sun={r.placements.find((p) => p.body === "Sun")!.sign}
        moon={r.moonSigns.length === 1 ? r.moonSigns[0] : null}
        rising={r.asc?.sign ?? null}
        lifePath={r.numbers.lifePath}
        center={r.matrix.E}
      />

      <p className="muted small note">Astrology and numerology are for reflection. Your real choices matter more than any chart.</p>
    </div>
  );
}
