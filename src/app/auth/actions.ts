"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; message?: string; email?: string };

function read(form: FormData) {
  return {
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  };
}

// Never show raw auth errors: they can reveal whether an email has an account (docs/template.md).
function friendly(e: { status?: number; code?: string }, mode: "in" | "up") {
  if (e.status === 429 || e.code === "over_request_rate_limit" || e.code === "over_email_send_rate_limit") return "Too many tries. Wait a few minutes and try again.";
  if (mode === "up" && e.code === "weak_password") return "Choose a stronger password: at least 8 characters, not a common one.";
  if (mode === "in" && e.code === "email_not_confirmed") return "Confirm your email first: check your inbox for our link.";
  return mode === "in" ? "That email and password don't match." : "We couldn't create that account. Check your email address and try again.";
}

export async function signIn(_: AuthState, form: FormData): Promise<AuthState> {
  const { email, password } = read(form);
  if (!email || !password) return { error: "Enter your email and password.", email };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: friendly(error, "in"), email };
  redirect("/home");
}

export async function signUp(_: AuthState, form: FormData): Promise<AuthState> {
  const { email, password } = read(form);
  if (!email || password.length < 8) return { error: "Use a valid email and a password of at least 8 characters.", email };
  // COPPA: no accounts for under-13s. Checked on the server, not only in the form.
  if (form.get("age_ok") !== "on") return { error: "You need to be 13 or older to create an account.", email };
  const h = await headers();
  const origin = h.get("origin") ?? `https://${h.get("host")}`;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${origin}/auth/callback` },
  });
  if (error) return { error: friendly(error, "up"), email };
  if (data.session) redirect("/home");
  return { message: "Check your email for a link to confirm your account." };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
