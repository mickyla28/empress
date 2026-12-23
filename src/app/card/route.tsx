import { SIGNS, type Sign } from "@/lib/calc/astro";
import { arcanaName } from "@/lib/calc/numbers";
import { NUMBER } from "@/lib/meanings";
import { storyImage } from "@/lib/story";
import { energy } from "@/lib/energies";

// Personal story image: /card?n=Shan&s=Capricorn&m=Sagittarius&r=Cancer&lp=4&e=4
// Results only (signs and numbers). Every value is checked, because anyone can edit the URL.
const sign = (x: string | null) => (SIGNS.includes(x as Sign) ? (x as Sign) : null);
const LIFE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const sun = sign(q.get("s")), moon = sign(q.get("m")), rising = sign(q.get("r"));
  const lp = Number(q.get("lp")), e = Number(q.get("e"));
  if (!sun || !LIFE.includes(lp) || !Number.isInteger(e) || e < 1 || e > 22) return new Response("Bad request", { status: 400 });
  const name = (q.get("n") ?? "").replace(/[^\p{L}\p{M} '.-]/gu, "").trim().slice(0, 20);
  return storyImage({
    kicker: name ? `${name}'s reading` : "My reading",
    title: `${sun} Sun`,
    rows: [
      { label: "Moon", value: moon ?? "Unclear", note: moon ? undefined : "It changed sign on the birth day" },
      { label: "Rising", value: rising ?? "Unknown", note: rising ? undefined : "Needs a birth time" },
      { label: "Life Path", value: String(lp), note: NUMBER[lp].split(":")[0] },
      { label: "Matrix center", value: String(e), note: arcanaName(e, "marseille") },
    ],
    quote: energy(e).hook,
    footer: "Find yours at Empress", mark: "星", site: new URL(req.url).host,
  });
}
