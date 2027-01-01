// Journal and moon intentions (Shan, 2027-01-01). Shared by the page (browser) and the save actions (server).
// Guests: entries stay in this browser (localStorage `empress.journal`). Signed in: `journal_entries` table (RLS, owner only).
// No "did it come true?" (Shan).

export const MOODS = ["Calm", "Hopeful", "Happy", "Tired", "Anxious", "Sad"] as const;
export type Mood = (typeof MOODS)[number];
export type Prompt = "intention" | "step" | "release" | "reflect";
export type Entry = { id: string; date: string; prompt: Prompt; body: string; mood?: Mood; phase?: string; day?: number; card?: string };

export const LOCAL_KEY = "empress.journal";
export const MAX_BODY = 1000;

// Four prompts across the moon's cycle (the usual new-moon-intention, full-moon-release practice).
export const PROMPTS: Record<Prompt, { title: string; ask: string; placeholder: string }> = {
  intention: { title: "Set an intention", ask: "New moon: what do you want to grow this cycle? Write it as if it's already happening.", placeholder: "I'm making work I'm proud of, and people can see it." },
  step: { title: "Take a step", ask: "Waxing moon: what's one thing you did, or will do, toward your intention?", placeholder: "I sent the email I'd been putting off." },
  release: { title: "Let go and give thanks", ask: "Full moon: what are you ready to let go of? What are you grateful for?", placeholder: "I'm letting go of waiting for permission. Grateful for my sister's call." },
  reflect: { title: "Rest and reflect", ask: "Waning moon: what did this cycle teach you?", placeholder: "Slow weeks still count." },
};
export const promptFor = (angle: number): Prompt => (angle < 67.5 || angle >= 337.5 ? "intention" : angle < 157.5 ? "step" : angle < 247.5 ? "release" : "reflect");

const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

// Checks one entry from the browser. Returns null if it isn't usable.
export function cleanEntry(raw: unknown): Omit<Entry, "id"> | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const body = typeof r.body === "string" ? r.body.trim().slice(0, MAX_BODY) : "";
  if (!body || !isDate(r.date) || !(typeof r.prompt === "string" && r.prompt in PROMPTS)) return null;
  const out: Omit<Entry, "id"> = { date: r.date, prompt: r.prompt as Prompt, body };
  if (MOODS.includes(r.mood as Mood)) out.mood = r.mood as Mood;
  if (typeof r.phase === "string" && r.phase.length <= 20) out.phase = r.phase;
  if (Number.isInteger(r.day) && (r.day as number) >= 1 && (r.day as number) <= 22) out.day = r.day as number;
  if (typeof r.card === "string" && /^[a-z0-9-]{2,14}$/.test(r.card)) out.card = r.card;
  return out;
}
