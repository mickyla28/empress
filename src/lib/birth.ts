// Shared birth-details shape and checks, used by the guest flow and saved profiles.
export type BirthInput = {
  full_name: string | null; // recommended, optional
  birth_date: string; // YYYY-MM-DD, required
  birth_time: string | null; // HH:MM, recommended, optional
  birth_place: string; // required, picked from place search
  latitude: number;
  longitude: number;
  timezone: string; // IANA name, e.g. Asia/Manila
};

export const GUEST_KEY = "empress.guest";

export function checkBirth(raw: Record<string, unknown>): { ok: true; data: BirthInput } | { ok: false; error: string } {
  const s = (k: string) => String(raw[k] ?? "").trim();
  const birth_date = s("birth_date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth_date) || Number.isNaN(Date.parse(birth_date))) return { ok: false, error: "Enter the birth date." };
  const year = Number(birth_date.slice(0, 4));
  if (year < 1800 || Date.parse(birth_date) > Date.now() + 86400000) return { ok: false, error: "Check the birth date: it should be a real date, not in the future." };
  const birth_time = s("birth_time");
  if (birth_time && !/^\d{2}:\d{2}$/.test(birth_time)) return { ok: false, error: "Enter the birth time as hours and minutes." };
  const birth_place = s("birth_place");
  const latitude = Number(raw.latitude);
  const longitude = Number(raw.longitude);
  const timezone = s("timezone");
  if (!birth_place || !s("latitude") || !s("longitude") || !timezone || Math.abs(latitude) > 90 || Math.abs(longitude) > 180)
    return { ok: false, error: "Search for the birthplace and pick it from the list." };
  try { new Intl.DateTimeFormat("en", { timeZone: timezone }); } catch { return { ok: false, error: "Search for the birthplace and pick it from the list." }; }
  const full_name = s("full_name").slice(0, 200) || null;
  return { ok: true, data: { full_name, birth_date, birth_time: birth_time || null, birth_place: birth_place.slice(0, 200), latitude, longitude, timezone } };
}

export const PARTNER_KEY = "empress.partner";

// Picks the fields that start with a prefix (e.g. "b_") and strips it, for forms with two people.
export function withPrefix(raw: Record<string, unknown>, prefix: string) {
  return Object.fromEntries(Object.entries(raw).filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k.slice(prefix.length), v]));
}
