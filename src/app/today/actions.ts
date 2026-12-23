"use server";

import { checkBirth } from "@/lib/birth";
import { buildDaily, type Daily } from "@/lib/daily";
import { createClient } from "@/lib/supabase/server";

export type DailyResult = { daily?: Daily; name?: string | null; error?: string };

// The browser sends its own date and time zone, so "today" is the visitor's today.
function checkDay(date: unknown, tz: unknown): { date: string; tz: string } | null {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Math.abs(Date.parse(date) - Date.now()) > 3 * 864e5) return null;
  if (typeof tz !== "string" || tz.length > 64) return null;
  try { new Intl.DateTimeFormat("en", { timeZone: tz }); } catch { return null; }
  return { date, tz };
}

export async function getDaily(raw: unknown, date: unknown, tz: unknown): Promise<DailyResult> {
  const day = checkDay(date, tz);
  const res = checkBirth((raw ?? {}) as Record<string, unknown>);
  if (!day || !res.ok) return { error: "Your details look incomplete. Enter them again." };
  try { return { daily: buildDaily(res.data, day.date, day.tz), name: res.data.full_name }; }
  catch { return { error: "Couldn't read today's sky. Try again." }; }
}

export async function getDailyForProfile(id: unknown, date: unknown, tz: unknown): Promise<DailyResult> {
  const day = checkDay(date, tz);
  if (!day || typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) return { error: "That profile wasn't found." };
  const supabase = await createClient();
  // RLS: only the signed-in owner can read this row.
  const { data: p } = await supabase
    .from("birth_profiles")
    .select("full_name, nickname, birth_date, birth_time, birth_place, latitude, longitude, timezone")
    .eq("id", id)
    .maybeSingle();
  if (!p) return { error: "That profile wasn't found. Sign in again?" };
  const res = checkBirth({ ...p, birth_time: p.birth_time?.slice(0, 5) ?? "" });
  if (!res.ok) return { error: "This profile needs its birthplace picked from the list again." };
  try { return { daily: buildDaily(res.data, day.date, day.tz), name: p.nickname || p.full_name }; }
  catch { return { error: "Couldn't read today's sky. Try again." }; }
}
