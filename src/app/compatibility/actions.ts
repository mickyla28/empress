"use server";

import { checkBirth } from "@/lib/birth";
import { buildCompat, type Compat } from "@/lib/compat";

// Compares two people from details in the visitor's browser. Nothing is stored.
export async function getCompat(a: unknown, b: unknown, labels: [string, string]): Promise<{ compat?: Compat; error?: string }> {
  const ra = checkBirth((a ?? {}) as Record<string, unknown>);
  if (!ra.ok) return { error: `Person 1: ${ra.error}` };
  const rb = checkBirth((b ?? {}) as Record<string, unknown>);
  if (!rb.ok) return { error: `Person 2: ${rb.error}` };
  const clean = (s: unknown, d: string) => (typeof s === "string" && s.trim() ? s.trim().slice(0, 40) : d);
  try {
    return { compat: buildCompat(ra.data, rb.data, [clean(labels?.[0], "Person 1"), clean(labels?.[1], "Person 2")]) };
  } catch {
    return { error: "Couldn't calculate these charts. Check the birth dates and places." };
  }
}
