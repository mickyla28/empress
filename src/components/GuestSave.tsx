"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveGuestProfile } from "@/app/profiles/actions";
import { GUEST_KEY, type BirthInput } from "@/lib/birth";

// Save button for details entered without an account. Signed-out visitors get sign-in links instead.
export default function GuestSave({ data, onDone }: { data: BirthInput; onDone?: () => void }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [state, setState] = useState<{ error?: string; needsAuth?: boolean }>({});

  if (state.needsAuth)
    return (
      <div className="row">
        <Link className="btn fill" href="/signup">Create an account</Link>
        <Link className="btn" href="/login">Sign in</Link>
        <span className="hint">Your details wait in this browser. After signing in, save them from your profiles page.</span>
      </div>
    );

  return (
    <div className="row">
      <button
        className="btn fill"
        disabled={pending}
        onClick={() =>
          start(async () => {
            const res = await saveGuestProfile(data);
            if (res.ok) {
              localStorage.removeItem(GUEST_KEY);
              onDone?.();
              router.push("/home");
              router.refresh();
            } else setState(res);
          })
        }
      >
        {pending ? "Saving…" : "Save to my profiles"}
      </button>
      <button
        className="btn"
        type="button"
        onClick={() => {
          localStorage.removeItem(GUEST_KEY);
          onDone?.();
          router.push("/start");
        }}
      >
        Forget these details
      </button>
      {state.error && <p className="err" role="alert">{state.error}</p>}
    </div>
  );
}
