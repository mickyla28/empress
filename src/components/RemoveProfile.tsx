"use client";

import { useTransition } from "react";
import { deleteProfile } from "@/app/profiles/actions";

// Asks before deleting, and locks the button so a double tap only sends one request.
export default function RemoveProfile({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className="link-del"
      disabled={pending}
      onClick={() => {
        if (!confirm(`Remove ${name ? `${name}'s profile` : "this profile"}? This can't be undone.`)) return;
        const f = new FormData();
        f.set("id", id);
        start(() => deleteProfile(f));
      }}
    >
      {pending ? "Removing…" : "Remove"}
    </button>
  );
}
