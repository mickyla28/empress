import Link from "next/link";
import MiniMatrix, { mainChakra } from "@/components/MiniMatrix";
import RemoveProfile from "@/components/RemoveProfile";
import { arcanaName, fullMatrix } from "@/lib/calc/numbers";
import { energy } from "@/lib/energies";

export type ProfileRow = { id: string; full_name: string | null; nickname: string | null; relationship: string; birth_date: string; birth_time: string | null };

export const REL: Record<string, string> = { self: "Me", partner: "Partner", friend: "Friend", family: "Family", other: "Other" };

function fmtDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function fmtTime(t: string | null) {
  if (!t) return null;
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

// Profile card on /home: first name, birthday, matrix center + card, hook, mini matrix, glow in the chakra
// colour of their main energy (see mainChakra). Remove sits in the ⋯ menu and still asks first.
export default function ProfileCard({ p }: { p: ProfileRow }) {
  const m = fullMatrix(p.birth_date), n = m.points.E, ch = mainChakra(m);
  const firstName = p.nickname || p.full_name?.split(/\s+/)[0] || "Unnamed";
  return (
    <li className="card pcard arch" style={{ "--glow": ch.color } as React.CSSProperties}>
      <div className="pc-top">
        <span className="rel">{REL[p.relationship] ?? p.relationship}</span>
        <details className="pmenu">
          <summary aria-label={`More for ${firstName}`}>⋯</summary>
          <div className="pmenu-list"><RemoveProfile id={p.id} name={firstName} /></div>
        </details>
      </div>
      <div className="pc-head">
        <div>
          <h2>{firstName}</h2>
          {p.full_name && p.full_name !== firstName && <p className="muted small">{p.full_name}</p>}
          <p className="small">{fmtDate(p.birth_date)}{fmtTime(p.birth_time) && ` · ${fmtTime(p.birth_time)}`}</p>
        </div>
        <MiniMatrix />
      </div>
      <p className="pc-num"><span>{n}</span> {arcanaName(n, "marseille")}</p>
      <p className="hook small">{energy(n).hook}</p>
      <div className="row pc-btns">
        <Link className="btn fill small-btn" href={`/reading/${p.id}`}>Open reading</Link>
        <Link className="btn small-btn" href={`/today/${p.id}`}>Today</Link>
        <Link className="pc-compare" href={`/compatibility?a=${p.id}#yours`}>Compare</Link>
      </div>
    </li>
  );
}
