import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// 1080×1920 story images (Instagram/TikTok). Empress brand: obsidian, bone, silver arch, mauve, oxblood.
// Never put birth dates, times or places on a card.
const C = { bg: "#0E0D0C", bone: "#EDE6D8", plum: "#3E3239", mauve: "#B79AA8", ox: "#5C2A33", silver: "#A9A49C" };
const font = (f: string) => readFile(join(process.cwd(), "assets/fonts", f));

export type StoryRow = { label: string; value: string; note?: string };

// mark: one brush character at the foot of the arch (爱 compatibility, 星 personal). Its slot is where custom
// illustration would go later.
export async function storyImage({ kicker, title, rows, footer, mark, site, quote }: { kicker: string; title: string; rows: StoryRow[]; footer: string; mark: string; site: string; quote?: string }) {
  const [zcool, zen, zen5, brush] = await Promise.all([font("zcool.ttf"), font("zen.ttf"), font("zen-500.ttf"), font("brush.ttf")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: C.bg, color: C.bone, padding: "96px 80px 88px", fontFamily: "Zen" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontFamily: "Brush", fontSize: 72, letterSpacing: 4 }}>Empress</span>
          <span style={{ fontFamily: "Brush", fontSize: 56, color: C.ox }}>女帝</span>
        </div>
        <div style={{ marginTop: 64, flex: 1, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", border: `2px solid ${C.silver}`, borderRadius: "460px 460px 4px 4px", padding: "150px 64px 64px" }}>
          <span style={{ fontSize: 34, color: C.mauve, fontWeight: 500 }}>{kicker}</span>
          <span style={{ fontFamily: "Zcool", fontSize: title.length > 18 ? 76 : 96, marginTop: 16, textAlign: "center", lineHeight: 1.1 }}>{title}</span>
          <div style={{ display: "flex", flexDirection: "column", width: "100%", marginTop: 56, borderTop: "1px solid rgba(169,164,156,.35)" }}>
            {rows.map((r) => (
              <div key={r.label} style={{ display: "flex", flexDirection: "column", padding: "26px 8px", borderBottom: "1px solid rgba(169,164,156,.35)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 30, color: C.silver }}>{r.label}</span>
                  <span style={{ fontFamily: "Zcool", fontSize: 48 }}>{r.value}</span>
                </div>
                {r.note && <span style={{ fontSize: 28, color: C.silver, marginTop: 6 }}>{r.note}</span>}
              </div>
            ))}
          </div>
          {quote && <span style={{ marginTop: 48, fontSize: 44, lineHeight: 1.3, color: C.bone, textAlign: "center", padding: "0 40px" }}>{`\u201C${quote}\u201D`}</span>}
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <span style={{ fontFamily: "Brush", fontSize: 240, lineHeight: 1, color: C.mauve, opacity: 0.85 }}>{mark}</span>
          </div>
        </div>
        <span style={{ marginTop: 44, fontSize: 30, color: C.silver }}>{footer}</span>
        <span style={{ marginTop: 6, fontSize: 30, color: C.bone, fontWeight: 500 }}>{site}</span>
      </div>
    ),
    {
      width: 1080, height: 1920,
      fonts: [
        { name: "Zcool", data: zcool, weight: 400 }, { name: "Zen", data: zen, weight: 400 },
        { name: "Zen", data: zen5, weight: 500 }, { name: "Brush", data: brush, weight: 400 },
      ],
      headers: { "Cache-Control": "public, max-age=86400, immutable", "Content-Disposition": "inline; filename=empress-story.png" },
    },
  );
}
