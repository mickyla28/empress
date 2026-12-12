"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BirthFields from "@/components/BirthFields";
import { checkBirth, GUEST_KEY } from "@/lib/birth";

// Reading without an account: details stay in this browser until the visitor chooses to save them.
export default function GuestForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  return (
    <form
      className="card pform"
      onSubmit={(e) => {
        e.preventDefault();
        const res = checkBirth(Object.fromEntries(new FormData(e.currentTarget)));
        if (!res.ok) return setError(res.error);
        localStorage.setItem(GUEST_KEY, JSON.stringify(res.data));
        router.push("/reading");
      }}
    >
      <div className="grid2">
        <BirthFields />
      </div>
      {error && <p className="err" role="alert">{error}</p>}
      <div className="row">
        <button className="btn fill">See my reading</button>
        <span className="hint">No account needed. Your details stay in this browser unless you save them.</span>
      </div>
    </form>
  );
}
