"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createProfile } from "@/app/profiles/actions";
import BirthFields from "@/components/BirthFields";

export default function ProfileForm() {
  const [state, run, pending] = useActionState(createProfile, {});
  return (
    <form action={run} className="card pform">
      <div className="grid2">
        <label>
          <span>Nickname <span className="opt">(optional)</span></span>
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
        <BirthFields />
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <div className="row">
        <button className="btn fill" disabled={pending}>{pending ? "Saving…" : "Save profile"}</button>
        <Link className="btn" href="/home">Cancel</Link>
      </div>
    </form>
  );
}
