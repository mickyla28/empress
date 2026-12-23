"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { checkBirth, type BirthInput } from "@/lib/birth";

export type ProfileState = { error?: string };

const RELATIONS = ["self", "partner", "friend", "family", "other"];

async function insertProfile(data: BirthInput, extra: { nickname: string | null; relationship: string }) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { needsAuth: true as const };
  const { error } = await supabase.from("birth_profiles").insert({ ...data, ...extra });
  if (error) {
    console.error("insert birth_profiles", error.code, error.message); // full detail in server logs only
    return { error: "We couldn't save that profile. Try again in a moment." };
  }
  revalidatePath("/home");
  return { ok: true as const };
}

export async function createProfile(_: ProfileState, form: FormData): Promise<ProfileState> {
  const res = checkBirth(Object.fromEntries(form));
  if (!res.ok) return { error: res.error };
  const rel = String(form.get("relationship") ?? "");
  const out = await insertProfile(res.data, {
    nickname: String(form.get("nickname") ?? "").trim().slice(0, 80) || null,
    relationship: RELATIONS.includes(rel) ? rel : "other",
  });
  if ("needsAuth" in out) redirect("/login");
  if ("error" in out) return { error: out.error };
  redirect("/home");
}

// Saves details entered without an account (from /reading or the profiles page).
export async function saveGuestProfile(raw: unknown): Promise<{ ok?: true; error?: string; needsAuth?: true }> {
  const res = checkBirth((raw ?? {}) as Record<string, unknown>);
  if (!res.ok) return { error: res.error };
  return insertProfile(res.data, { nickname: null, relationship: "self" });
}

export async function deleteProfile(form: FormData) {
  const id = String(form.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const supabase = await createClient();
  await supabase.from("birth_profiles").delete().eq("id", id);
  revalidatePath("/home");
}
