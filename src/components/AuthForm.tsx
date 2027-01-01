"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthState } from "@/app/auth/actions";
import PasswordInput from "@/components/PasswordInput";

type Props = {
  mode: "login" | "signup";
  action: (state: AuthState, form: FormData) => Promise<AuthState>;
};

export default function AuthForm({ mode, action }: Props) {
  const [state, run, pending] = useActionState(action, {});
  const login = mode === "login";
  return (
    <form action={run} className="auth card">
      <span className="k" aria-hidden="true">{login ? "归" : "始"}</span>
      <h1>{login ? "Welcome back" : "Create your account"}</h1>
      <p className="muted">{login ? "Sign in to see your saved profiles, readings and journal." : "Only needed to save profiles, readings and your journal. Readings work without an account."}</p>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required defaultValue={state.email} key={state.email} />
      </label>
      <label>
        Password
        <PasswordInput name="password" autoComplete={login ? "current-password" : "new-password"} minLength={login ? undefined : 8} required />
      </label>
      {!login && (
        <label className="check">
          <input type="checkbox" name="age_ok" required />
          <span>I&apos;m 13 or older and agree to the <Link href="/privacy">privacy notice</Link>.</span>
        </label>
      )}
      {state.error && <p className="err" role="alert">{state.error}</p>}
      {state.message && <p className="ok" role="status">{state.message}</p>}
      <button className="btn fill" disabled={pending}>{pending ? "One moment…" : login ? "Sign in" : "Create account"}</button>
      <p className="muted small">
        {login ? "New here? " : "Already have an account? "}
        <Link href={login ? "/signup" : "/login"}>{login ? "Create an account" : "Sign in"}</Link>
      </p>
    </form>
  );
}
