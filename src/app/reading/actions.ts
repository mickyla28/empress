"use server";

import { checkBirth } from "@/lib/birth";
import { buildReport, type Report } from "@/lib/report";

// Builds a reading from details kept in the visitor's browser. Nothing is stored.
export async function getReport(raw: unknown): Promise<{ report?: Report; error?: string }> {
  const res = checkBirth((raw ?? {}) as Record<string, unknown>);
  if (!res.ok) return { error: res.error };
  try {
    return { report: buildReport(res.data) };
  } catch {
    return { error: "Couldn't calculate this chart. Check the birth date and place." };
  }
}
