"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ProfileState = { error?: string };

const RELATIONS = ["self", "partner", "friend", "family", "other"];

export async function createProfile(_: ProfileState, form: FormData): Promise<ProfileState> {
  const s = (k: string) => String(form.get(k) ?? "").trim();
  const full_name = s("full_name");
  const birth_date = s("birth_date");
  const relationship = RELATIONS.includes(s("relationship")) ? s("relationship") : "other";
  if (!full_name) return { error: "Enter the full birth name." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth_date)) return { error: "Enter the birth date." };

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/login");

  const { error } = await supabase.from("birth_profiles").insert({
    full_name,
    nickname: s("nickname") || null,
    relationship,
    birth_date,
    birth_time: s("birth_time") || null,
    birth_place: s("birth_place") || null,
  });
  if (error) return { error: error.message };
  revalidatePath("/home");
  redirect("/home");
}

export async function deleteProfile(form: FormData) {
  const id = String(form.get("id") ?? "");
  const supabase = await createClient();
  await supabase.from("birth_profiles").delete().eq("id", id);
  revalidatePath("/home");
}
