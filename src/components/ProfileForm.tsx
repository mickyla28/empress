"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createProfile } from "@/app/profiles/actions";

export default function ProfileForm() {
  const [state, run, pending] = useActionState(createProfile, {});
  return (
    <form action={run} className="card pform">
      <div className="grid2">
        <label className="full">
          Full birth name
          <input name="full_name" required maxLength={200} placeholder="As written on the birth certificate" />
          <span className="hint">Used for numerology, so spelling matters.</span>
        </label>
        <label>
          Nickname <span className="opt">(optional)</span>
          <input name="nickname" maxLength={80} placeholder="What you call them" />
        </label>
        <label>
          Who is this?
          <select name="relationship" defaultValue="self">
            <option value="self">Me</option>
            <option value="partner">Partner</option>
            <option value="friend">Friend</option>
            <option value="family">Family</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>
          Birth date
          <input name="birth_date" type="date" required />
        </label>
        <label>
          Birth time <span className="opt">(optional)</span>
          <input name="birth_time" type="time" />
          <span className="hint">Needed for Rising sign and houses.</span>
        </label>
        <label className="full">
          Birthplace <span className="opt">(optional)</span>
          <input name="birth_place" maxLength={200} placeholder="City, province, country" />
          <span className="hint">Place search with automatic coordinates comes in Phase 2.</span>
        </label>
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <div className="row">
        <button className="btn fill" disabled={pending}>{pending ? "Saving…" : "Save profile"}</button>
        <Link className="btn" href="/home">Cancel</Link>
      </div>
    </form>
  );
}
