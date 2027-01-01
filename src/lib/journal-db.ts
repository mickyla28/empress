import "server-only";
import { cleanEntry, type Entry } from "@/lib/journal";

// Database rows for journal_entries <-> Entry. Extra fields live in `data` (jsonb).
export type Row = { id: string; entry_date: string; body: string | null; kind: string; data: Record<string, unknown> };
export const COLS = "id, entry_date, body, kind, data";

export const toEntry = (r: Row): Entry => ({ prompt: "reflect", ...cleanEntry({ ...r.data, body: r.body, date: r.entry_date }), id: r.id, date: r.entry_date, body: r.body ?? "" });

export const toRow = (e: Omit<Entry, "id">) => ({
  kind: e.prompt === "intention" || e.prompt === "369" ? "intention" : ["script", "affirm"].includes(e.prompt) ? "manifestation" : e.card ? "tarot" : "note",
  body: e.body, entry_date: e.date,
  data: { prompt: e.prompt, mood: e.mood, phase: e.phase, day: e.day, card: e.card, session: e.session },
});
