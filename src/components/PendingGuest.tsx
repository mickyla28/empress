"use client";

import { use, useState } from "react";
import { browser } from "react-dom";
import GuestSave from "@/components/GuestSave";
import { fmtDate, readGuest } from "@/components/ReadingView";

// On the profiles page: offers to save details entered before signing in.
export default function PendingGuest() {
  use(browser("Guest birth details are kept in localStorage."));
  const [d, setD] = useState(readGuest);
  if (!d) return null;
  return (
    <section className="card save">
      <h2>Save the details you entered?</h2>
      <p className="muted">
        {d.full_name || "Unnamed"} · {fmtDate(d.birth_date)} · {d.birth_place}
      </p>
      <GuestSave data={d} onDone={() => setD(null)} />
    </section>
  );
}
