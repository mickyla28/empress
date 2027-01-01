// Date and time display, shared by client and server components.
export function fmtDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function fmtTime(t: string | null) {
  if (!t) return null;
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export const whoLine = (date: string, time: string | null, place: string) =>
  [fmtDate(date), fmtTime(time) ?? "time unknown", place].filter(Boolean).join(" · ");
