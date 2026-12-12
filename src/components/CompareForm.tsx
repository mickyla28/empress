"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CompareForm({ profiles }: { profiles: { id: string; name: string }[] }) {
  const router = useRouter();
  const [err, setErr] = useState("");
  return (
    <form
      className="card pform compare"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const a = String(f.get("a")), b = String(f.get("b"));
        if (a === b) return setErr("Pick two different people.");
        router.push(`/compatibility/${a}/${b}`);
      }}
    >
      <h2>Compare two profiles</h2>
      <div className="grid2">
        <label>First person<select name="a" defaultValue={profiles[0].id}>{profiles.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label>Second person<select name="b" defaultValue={profiles[1].id}>{profiles.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
      </div>
      {err && <p className="err" role="alert">{err}</p>}
      <div className="row"><button className="btn fill">Compare</button></div>
    </form>
  );
}
