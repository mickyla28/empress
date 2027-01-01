// Journal and moon intentions (Shan, 2027-01-01). Shared by the page (browser) and the save actions (server).
// Guests: entries stay in this browser (localStorage `empress.journal`). Signed in: `journal_entries` table (RLS, owner only).
// No "did it come true?" (Shan).

export const MOODS = ["Calm", "Hopeful", "Happy", "Tired", "Anxious", "Sad"] as const;
export type Mood = (typeof MOODS)[number];
export type Prompt = "intention" | "step" | "release" | "reflect" | "369" | "script" | "affirm";
export const SESSIONS = ["morning", "afternoon", "night"] as const;
export type Session = (typeof SESSIONS)[number];
export type Entry = { id: string; date: string; prompt: Prompt; body: string; mood?: Mood; phase?: string; day?: number; card?: string; session?: Session };

export const LOCAL_KEY = "empress.journal";
export const MAX_BODY = 1000;

// Four prompts across the moon's cycle (the usual new-moon-intention, full-moon-release practice).
export const PROMPTS: Record<Prompt, { title: string; ask: string; placeholder: string }> = {
  intention: { title: "Set an intention", ask: "New moon: what do you want to grow this cycle? Write it as if it's already happening.", placeholder: "I'm making work I'm proud of, and people can see it." },
  step: { title: "Take a step", ask: "Waxing moon: what's one thing you did, or will do, toward your intention?", placeholder: "I sent the email I'd been putting off." },
  release: { title: "Let go and give thanks", ask: "Full moon: what are you ready to let go of? What are you grateful for?", placeholder: "I'm letting go of waiting for permission. Grateful for my sister's call." },
  reflect: { title: "Rest and reflect", ask: "Waning moon: what did this cycle teach you?", placeholder: "Slow weeks still count." },
  "369": { title: "369", ask: "Pick one short intention and write it out, one line each time.", placeholder: "I'm calm, paid well and proud of my work." },
  script: { title: "Scripting", ask: "Write about a day in your life as if what you want has already happened.", placeholder: "It's a Saturday in June. I wake up in my own place, coffee by the window…" },
  affirm: { title: "Affirmation", ask: "Say it, write it, and change any word that doesn't feel true for you.", placeholder: "I'm allowed to begin before I'm ready." },
};

// How each practice works (Shan, 2027-01-01). Plain steps; these are focus practices, not guarantees.
export const GUIDES: Record<"369" | "script" | "affirm", string[]> = {
  "369": [
    "Choose one intention and keep it short, in the present tense.",
    "Write it 3 times in the morning, 6 times in the afternoon and 9 times at night.",
    "Keep the same words for a few weeks, so it stays in your mind.",
  ],
  script: [
    "Write as if it's already true: \"I am\", \"I have\", not \"I will\".",
    "Add small, real details: where you are, who's there, how it feels.",
    "Read it back once a week and change anything that no longer fits.",
  ],
  affirm: [
    "Keep it short, positive and in the present tense.",
    "Say it out loud once in the morning, or write it where you'll see it.",
    "If it feels false, soften it: \"I'm learning to…\" works too.",
  ],
};
export const SESSION_COUNT: Record<Session, number> = { morning: 3, afternoon: 6, night: 9 };
export const sessionNow = (h = new Date().getHours()): Session => (h < 12 ? "morning" : h < 18 ? "afternoon" : "night");

// One affirmation per Major Arcana energy (Marseille numbers, same as the matrix and day energy).
export const AFFIRM: Record<number, string> = {
  1: "I have what I need, and I use it.", 2: "I trust what I already know.", 3: "I let good things grow at their own pace.",
  4: "I build steady things, one clear step at a time.", 5: "I learn from people who've walked this road.", 6: "I choose what matches who I really am.",
  7: "I know where I'm going, and I keep going.", 8: "I act fairly, and I expect fairness back.", 9: "I make space to hear myself.",
  10: "I'm ready when the timing turns.", 11: "My calm is stronger than my fear.", 12: "I can pause without losing my way.",
  13: "I let go of what's done, and make room.", 14: "I find the middle way, and it's enough.", 15: "I'm freer than I feel, and I can step away.",
  16: "What's true in my life can't be knocked down.", 17: "I'm allowed to hope again.", 18: "I can feel unsure and still be safe.",
  19: "I let myself enjoy what's good.", 20: "I answer what's calling me.", 21: "I finish what I start, and I celebrate it.",
  22: "I'm allowed to begin before I'm ready.",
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
  if (SESSIONS.includes(r.session as Session)) out.session = r.session as Session;
  return out;
}
