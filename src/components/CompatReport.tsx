import ArchMark from "@/components/ArchMark";
import type { Compat } from "@/lib/compat";
import { arcanaName } from "@/lib/calc/numbers";
import { energy } from "@/lib/energies";
import { ARCANA, ASPECT_TEXT, HOUSE, MATRIX_POINT, MATRIX_WHEEL, NUMBER, OVERLAY_VERB, PLANET } from "@/lib/meanings";
import ShareCompat from "@/components/ShareCompat";

const ord = (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`;
const kw = (p: string) => (p === "Rising" ? "outer style" : PLANET[p]);
const nm = (p: string) => (p === "Node" ? "North Node" : p);

function Section({ k, title, sub, children }: { k: string; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="rsec">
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

export default function CompatReport({ c, sample = false }: { c: Compat; sample?: boolean }) {
  const A = c.a.label, B = c.b.label;
  const easy = c.aspects.filter((x) => x.kind === "easy");
  const tricky = c.aspects.filter((x) => x.kind === "tricky");
  const intense = c.aspects.filter((x) => x.kind === "intense");
  const line = (x: Compat["aspects"][number]) => (
    <li key={`${x.a}-${x.b}-${x.name}`} className="aline">
      <p>
        <strong>{A}&apos;s {nm(x.a)}</strong> {x.name} <strong>{B}&apos;s {nm(x.b)}</strong> <span className="muted small">({x.orb}° apart)</span>
      </p>
      <p className="muted small">
        <span className="tag">{kw(x.a)}</span> + <span className="tag">{kw(x.b)}</span>. {ASPECT_TEXT[x.name].how}
        {ASPECT_TEXT[x.name].fix && <><br /><span className="fix">Try: {ASPECT_TEXT[x.name].fix}</span></>}
      </p>
    </li>
  );

  return (
    <div className="report">
      <p className="muted">Every pair of charts has easy links and tricky ones. The score sums them up; the sections below show what they are.</p>

      <Section k="爱" title="At a glance">
        <div className="card score">
          <p className="score-n"><span>{c.score}</span><small>/100</small></p>
          <div>
            <p className="eyebrow">Match score</p>
            <p className="hook">{c.score >= 75 ? "Easy chemistry. Don't get lazy with it." : c.score >= 55 ? "Real spark, real friction. The good kind of work." : "You rub each other the wrong way first. That's where the growth is."}</p>
            <p className="muted small">How much of your closest links flow rather than rub, tighter links counting more. A mood, not a verdict.</p>
          </div>
        </div>
        <ul className="sgrid two">
          {[c.a, c.b].map((p) => (
            <li key={p.label} className="card">
              <p className="eyebrow">{p.label}</p>
              <h3>{p.sun} Sun · {p.moon} Moon</h3>
              <p className="muted small">{p.rising ? `${p.rising} Rising` : "Rising unknown (no birth time)"} · Life Path {p.lifePath}</p>
            </li>
          ))}
        </ul>
        <div className="card note">
          <p className="eyebrow">Elements</p>
          <p>
            {A}: {Object.entries(c.elements.a).filter(([, v]) => v).map(([k, v]) => `${k} ${v}`).join(", ")}. {B}: {Object.entries(c.elements.b).filter(([, v]) => v).map(([k, v]) => `${k} ${v}`).join(", ")}.
          </p>
          <p className="muted small">
            {c.elements.shared.length
              ? `You share a lot of ${c.elements.shared.join(" and ")}, so you recognise each other's style quickly.`
              : "Your strongest elements differ, so you each bring something the other has less of. That's balance, but it takes more translating."}
          </p>
        </div>
      </Section>

      <Section k="和" title="What flows easily" sub="Closest links first. Smaller numbers mean a stronger link.">
        {easy.length ? <ul className="card alist">{easy.map(line)}</ul> : <p className="muted">No close easy links among the main planets.</p>}
      </Section>

      <Section k="火" title="What's tricky" sub="Each comes with something to try.">
        {tricky.length ? <ul className="card alist">{tricky.map(line)}</ul> : <p className="muted">No close tricky links among the main planets.</p>}
      </Section>

      {intense.length > 0 && (
        <Section k="合" title="Where you merge" sub="Conjunctions: the strongest links, which can feel great or heavy.">
          <ul className="card alist">{intense.map(line)}</ul>
        </Section>
      )}

      <Section k="宫" title="Where you land in each other's lives" sub="House overlays (Placidus). Needs the other person's birth time.">
        {c.overlays.length ? (
          <ul className="card alist">
            {c.overlays.map((o) => {
              const who = o.who === "a" ? A : B, other = o.who === "a" ? B : A;
              return (
                <li key={`${o.who}-${o.body}`} className="aline">
                  <p><strong>{who}&apos;s {o.body}</strong> {OVERLAY_VERB[o.body]} {other}&apos;s {ord(o.house)} house</p>
                  <p className="muted small">{HOUSE[o.house]}</p>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="muted">Add birth times for both people to see this.</p>
        )}
      </Section>

      <Section k="数" title="Numbers together">
        <div className="card table-wrap stack">
          <table>
            <tbody>
              {[c.a, c.b].map((p) => (
                <tr key={p.label}><th scope="row">{p.label}: Life Path</th><td className="num">{p.lifePath}</td><td className="full">{NUMBER[p.lifePath]}</td></tr>
              ))}
              <tr>
                <th scope="row">Couple matrix center<br /><span className="muted small">Marseille numbering</span></th>
                <td className="num">{c.coupleCenter}</td>
                <td className="full"><strong>{arcanaName(c.coupleCenter, "marseille")}</strong><br /><span className="hook">{energy(c.coupleCenter).hook}</span><br /><span className="muted small">{energy(c.coupleCenter).love} This uses one of several competing couple-matrix methods.</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        {c.a.lifePath === c.b.lifePath && <p className="muted small note">Same Life Path: you understand each other&apos;s drive, and share the same blind spots.</p>}
      </Section>

      <Section k="阵" title="Your matrices side by side" sub="Marseille numbering. Together = both points added, one of several couple-matrix methods.">
        <div className="card table-wrap stack trio">
          <table>
            <thead><tr><th scope="col">Point</th><th scope="col">{A}</th><th scope="col">{B}</th><th scope="col">Together</th></tr></thead>
            <tbody>
              {c.matrix.map((r) => {
                const label = r.key in MATRIX_POINT ? MATRIX_POINT[r.key as keyof typeof MATRIX_POINT].label : MATRIX_WHEEL[r.key].label;
                const cell = (n: number, who: string) => <td data-label={who}><span className="num">{n}</span><br /><span className="muted small">{arcanaName(n, "marseille")}</span></td>;
                return (
                  <tr key={r.key}>
                    <th scope="row">{label}{r.a === r.b && <><br /><span className="muted small">Same energy</span></>}</th>
                    {cell(r.a, A)}{cell(r.b, B)}{cell(r.together, "Together")}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="muted small note">Same numbers on a point mean you meet that part of life the same way. Different ones show what each of you brings.</p>
      </Section>

      <Section k="钱" title="Love and money" sub="From your couple matrix (Marseille numbering).">
        <ul className="sgrid two">
          {(["love", "money"] as const).map((k) => {
            const n = c.matrix.find((r) => r.key === k)!.together, e = energy(n);
            return (
              <li key={k} className="card">
                <p className="eyebrow">{k === "love" ? "In love" : "In money"} · {n} {arcanaName(n, "marseille")}</p>
                <p>{k === "love" ? e.love : e.money}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {!sample && <ShareCompat code={c.share} names={[A, B]} />}

      {c.moonUncertain && <p className="muted small note">Without a birth time the Moon's exact position isn't known, so its links and houses are left out for that person.</p>}
      <p className="muted small note">Astrology is for reflection. How you treat each other matters more than any chart.</p>
    </div>
  );
}
