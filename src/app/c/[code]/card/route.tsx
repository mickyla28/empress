import { decodeShare } from "@/lib/share";
import { arcanaName } from "@/lib/calc/numbers";
import { storyImage } from "@/lib/story";
import { energy } from "@/lib/energies";

// Story image for a shared compatibility result. Same results-only data as the /c/[code] page.
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const s = decodeShare((await params).code);
  if (!s) return new Response("Not found", { status: 404 });
  const [A, B] = s.names;
  const top = s.easy[0];
  return storyImage({
    kicker: "Compatibility",
    title: `${A} & ${B}`,
    rows: [
      { label: `${A}`, value: `${s.sun[0]} Sun`, note: `${s.moon[0]} Moon${s.rising[0] ? ` · ${s.rising[0]} Rising` : ""} · Life Path ${s.lifePath[0]}` },
      { label: `${B}`, value: `${s.sun[1]} Sun`, note: `${s.moon[1]} Moon${s.rising[1] ? ` · ${s.rising[1]} Rising` : ""} · Life Path ${s.lifePath[1]}` },
      ...(top ? [{ label: "Easiest link", value: top.kind, note: `${A}'s ${top.a} and ${B}'s ${top.b}` }] : []),
      { label: "Couple matrix", value: String(s.center), note: arcanaName(s.center, "marseille") },
    ],
    quote: energy(s.center).hook,
    footer: "Read together at Empress", mark: "爱", site: new URL(req.url).host,
  });
}
