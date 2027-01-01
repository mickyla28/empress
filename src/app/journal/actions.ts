"use server";

import { createClient } from "@/lib/supabase/server";
import { cleanEntry, type Entry } from "@/lib/journal";
import { COLS, toEntry, toRow, type Row } from "@/lib/journal-db";

// Reject dates far from today (the browser sends its own local date).
const nearToday = (d: string) => Math.abs(Date.parse(d) - Date.now()) < 2 * 86_400_000;

export async function addEntry(raw: unknown): Promise<{ entry?: Entry; error?: string; needsAuth?: true }> {
  const e = cleanEntry(raw);
  if (!e || !nearToday(e.date)) return { error: "That entry couldn't be saved. Check it isn't empty." };
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { needsAuth: true };
  const { data, error } = await supabase.from("journal_entries").insert(toRow(e)).select(COLS).single();
  if (error || !data) { console.error("insert journal_entries", error?.code, error?.message); return { error: "We couldn't save that. Try again in a moment." }; }
  return { entry: toEntry(data as Row) };
}

// Moves entries written on this phone into the account (after signing in).
export async function importEntries(raw: unknown): Promise<{ entries?: Entry[]; error?: string }> {
  const list = (Array.isArray(raw) ? raw : []).slice(0, 300).map(cleanEntry).filter((e): e is Omit<Entry, "id"> => !!e);
  if (!list.length) return { entries: [] };
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { error: "Sign in first." };
  const { data, error } = await supabase.from("journal_entries").insert(list.map(toRow)).select(COLS);
  if (error || !data) { console.error("import journal_entries", error?.code, error?.message); return { error: "We couldn't move them. Try again in a moment." }; }
  return { entries: (data as Row[]).map(toEntry) };
}

export async function deleteEntry(id: string): Promise<{ ok?: true }> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return {};
  const supabase = await createClient();
  await supabase.from("journal_entries").delete().eq("id", id); // RLS: only the owner's rows
  return { ok: true };
}
