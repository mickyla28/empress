@AGENTS.md

# Empress

A personal spiritual website: astrology, numerology, Destiny Matrix, tarot, forecasts, compatibility, manifestation and spirituality, read from one saved birth profile. The owner (Shan, they/them) is not a developer: explain in plain words, one step at a time.

## Live links and IDs

| Thing | Value |
|---|---|
| Live site | https://empress-rust.vercel.app (also empress-shan-mickyla.vercel.app) |
| Vercel | team `team_zziZykIkKAA5b8kn2g6jGAN0`, project `prj_wclOWOMGJwbVEQPSt1GMbUwefT3Y` (`empress`), functions region `sin1`, Node 24 |
| Supabase | project `xxfzslseqzwbqxjmcfhr` (`empress`), region `ap-southeast-1`, org "Shan" |
| Style preview artifact | https://claude.ai/artifact/4BpLz8YezetSCpYS7ArSw2 (source: `docs/design/style-preview.html`) |
| Font options artifact | https://claude.ai/artifact/QQtTdzcj6bd2pASBZrwhew (source: `docs/design/font-options.html`) |

Env vars (Vercel and `.env.local`, both public by design): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never commit `.env*`.

## How to work with Shan (rules)

- Don't agree by default. Stress-test first. Lead with the weakest point or the "no", then agree only with concrete reasons. No "great idea" filler, and don't repeat their framing back.
- Be direct and concise. Plain language, no jargon without a one-line explanation.
- **Never deploy unless Shan says to.** That includes Vercel deployments and applying Supabase migrations to the live database. Build and test locally, then report what's ready.
- Before any other outward or hard-to-undo action (new paid resource, delete), say what and where in one question.
- Readings are for reflection. Present astrology claims as "astrology says", never as fact, and never as predictions with certainty.
- Chart readings stay plain (no TikTok voice). **Exception (Shan approved 2026-12-24):** the 22 Destiny Matrix energies use the Empress voice (sharp, funny friend; blunt then kind; never mean or scary). Single source: `src/lib/energies.ts` (hook, light, shadow, love, money, work, stop), used by number pages, the matrix wheel, reading matrix table, birth cards (by card name), compatibility, `/c/` shared page and both story cards. Inspiration: Shan's Moonlight study; never copy their text, names or art.

## Approved decisions

- **Name:** Empress (arcana III). Brush characters 女帝. Name availability (trademark/domain) is NOT checked yet.
- **Audience:** Shan first, shareable with others later.
- **Accounts: optional.** Readings work without signing in. Sign-in (Supabase email + password) appears only when someone wants to save profiles, readings or journal entries. Guest details stay in the browser (`localStorage`, key `empress.guest`) until saved or forgotten.
- **Birth details:** birth date **required**, birthplace **required** (picked from place search so we get coordinates and time zone), birth time **recommended, optional**, full birth name **recommended, optional**. Always tell the person what's missing without the optional ones (no time: no Rising sign/houses, Moon may be uncertain; no name: no name numbers).
- **Readings:** both. Pre-written meanings for the library (cards, placements, Learn pages). AI-written personal readings that connect systems. All numbers are computed in code. The AI only writes text from computed data.
- **Dropped for now (Shan, 2026-12-12):** Forecasts (old Phase 4), Extras (old Phase 7: spirituality, Learn, Chinese zodiac, Buddhism), and the tarot daily pull. Don't build or advertise them.

### Look: Empress brand (Shan, 2026-12-13; replaces the isometric look)

**Source of truth: `docs/design/templates.md`** (Shan's brand file). Dark Zen controls layout and space; ornament is an accent, one per view.

- **Moodboard look (Shan, 2026-12-24, replaces all earlier colours):** blend of three boards: Dark Zen base (calm, empty space), Dark Nouveau ornament, Sade warmth and grain. **Palette only:** ink `#0E0C0D` page, charcoal `#1F1C1D` cards, burgundy `#5A1A24` / deep `#3B131E` buttons and glows, ivory `#E8E0D2` text (and the shoji section), oatmeal `#C9B8A3` muted text and lines, cognac `#6B3E26` rare (footer line). No gold, purple or bright colours. Signature: `Fan.tsx` (black fan behind the hero, low contrast), `ShojiShade.tsx` (fixed shoji window and branch shadow, slow drift and sway), paper-lantern glow in `.mist`, iron scroll ornament on `.band` dividers, iron curls in card corners, zebra only as a thin footer band and a 3px card hover edge, film grain overlay (`body::after`). **Rule for every page: dark, quiet, rich textures, one wild accent per page. Cut anything loud, busy or cute.**
- Colours: Obsidian `#0E0D0C` background, Bone `#EDE6D8` text, Dusk Plum `#3E3239` cards, Orchid Mauve `#B79AA8` highlights, Oxblood `#5C2A33` buttons and the 女帝 mark, Antique Silver `#A9A49C` hairlines and labels, Carved Bronze `#7A5A43` footer line, Hairline `#3A3532`, rice paper `#D9D2C0` for the light (shoji) section. Never pure white. No gradients, glows, shadows or hover lifts.
- Contrast (checked): bone on obsidian 15:1, on plum 9.8:1, on oxblood 9.2:1; silver on plum 4.9:1; mauve on plum 4.8:1. Hairline is invisible on plum, so dividers inside cards use silver at 22% opacity. Oxblood 女帝 on obsidian is decorative only (low contrast).
- Shapes: corners 2px or a full arch (`--arch`), nothing in between. Arch cards (`.card.arch`) for grids of items; section marks are a brush character inside a silver arch gate (`ArchMark.tsx`, `.sh .k`).
- Hero (Shan, 2026-12-24, final): centered brush "Empress", oxblood 女帝 under it, Pinyon tagline, lede, two buttons. No illustration. Behind it: plum glow `.mist` (60–80s drift, off under reduced motion; green removed). The stained-glass window and Cinzel Decorative were tried and dropped the same day. Nav logo stays brush. **Hero motion (Shan, 2026-12-24):** 女帝 paints in stroke by stroke (`HanziInk.tsx`: brush-font outlines masked by hand-placed centre lines in stroke order, ~2.5s), then Empress, tagline, lede, buttons fade up 0.3s apart; ink smoke drifts (`.mist .smoke`, 50s), faint glow breathes behind 女帝. Plays once per visit (`sessionStorage` `empress.intro`, inline script in `layout.tsx` + `HeroIntro.tsx`). Reduced motion shows everything at once. **Value first (Shan, 2026-12-24):** no page opens empty or on a bare form: `/today` shows the day energy for everyone (`DayEnergy.tsx`: date digits summed, reduced to 1–22, `day` line in `energies.ts`) + a birthday field; `/compatibility` shows a made-up Maya and Leo sample (same code as a real result) before "Now try yours"; `/start` and empty `/home` show `ResultPreview.tsx`. Match score: `scoreOf()` in `compat.ts` (own formula, explained on the page).
- Profiles page (Shan, 2026-12-24): nav shows first name (from the "Me" profile) or "Account" with a menu (email, Sign out) when signed in (`NavAccount.tsx`, in Suspense); outlines oatmeal 40% (`--outline`), no gold or cognac lines; `ProfileCard.tsx`: low arch, first name, birthday, matrix center + card + hook, `MiniMatrix.tsx` (same shape for everyone), glow in the chakra where the center number repeats (solar plexus if none), Open reading / Today / Compare (`/compatibility?a=<id>` prefills "you" from the saved profile, owner-only via RLS), Remove in the ⋯ menu; one profile adds a dashed "Add someone" card; "Coming next" = low cards with a Soon tag; footer zebra 3px.
- Destiny Matrix wheel (Shan, 2026-12-24): **chakra colours, only in the wheel and the "Physical & Energy Body Chart" table** (`CHAKRA` in `MatrixWheel.tsx`): crown #7B4F9E, third eye #3E4F8F, throat #6FA3B5, heart #5E8C61, solar plexus #D9C27A, sacral #B9642F (lifted from #B5622E for AA), root #9E2A2B; soft glow per node; other nodes ivory outline; oatmeal lines at low opacity; male line F–H violet, female G–I oxblood. Chakra points: physical = A line (A, A1, A2, A3, E, C2, C), energy = B line (B, B1, B2, B3, E, D2, D), emotions = sum. Heart points A3 = A2+E, B3 = B2+E (one common layout).
- **Decision (Shan, 2026-12-23): drop Inter and most spaced-capital eyebrow labels** (AI-look signs, see `docs/template.md`). Done on `dev` (2026-12-23): labels, buttons and nav use **Zen Kaku Gothic New 500**, 14–15px, sentence case, no wide tracking. Landing readings section is an editorial list (`.read-list`), not icon cards. Body Zen Kaku Gothic New weight 300 (muted text 400 so it stays readable).
- Pinyon Script: one line per page at most (landing: "the numbers already know.", Shan 2026-12-24).
- Patterns: Shoji Shadow = CSS lattice on rice paper + Shan's plum-branch ink image (`public/patterns/plum-branch.webp`, multiply, blurred, behind the `.light` section). Zebra Grain = thin band above the footer on every page (`public/patterns/zebra.webp`, cut from Shan's zebra photo, mirrored so it repeats without seams). Leopard Bloom and Carved Tile not built (no images yet). Shan's shoji photo isn't used (wall and floor in frame, can't repeat). Image rights: Shan was told the plum art may be stock and chose to deploy (2026-12-13).
- Type sizes from the template are desktop sizes; they scale down on phones.

Fonts (Google Fonts via `next/font`):
- Logo and brush characters: **Ma Shan Zheng**
- Headings: **ZCOOL XiaoWei**
- Paragraph text: **Zen Kaku Gothic New** (Shan rejected Zen Old Mincho and LXGW WenKai TC)
- Accent line: **Pinyon Script**
- Small UI labels, buttons: **Zen Kaku Gothic New 500** (Inter dropped 2026-12-23)

Decorations: brush characters for section headings in arch gates (星 数 阵 牌 爱 愿 道 家 生), accent 女帝 seal, vertical text column on the hero.

**Only simplified Chinese characters.** Ma Shan Zheng has no traditional forms: 愛 and 運 fall back to a plain font. Use 爱 and 运.

## Site map (approved)

1. My Profile hub (birth info once, saved profiles, summary, "your themes")
2. Astrology (chart wheel, Big 3, planets, houses, nodes, aspects; Placidus and Whole Sign toggle; auto-detected stelliums, tight conjunctions, birth moon phase)
3. Numerology & Life Paths (core numbers, master numbers, karmic debt and lessons, Y-as-vowel setting, Life Path pages)
4. Destiny Matrix (diagram, all points, 0 to 80 age line)
5. Tarot & Arcana (78 cards, birth cards, spreads, link to matrix)
6. Life Readings (career and purpose, love, money, life purpose)
7. Compatibility (elements, synastry aspects, house overlays, numerology match, couple matrix)
8. Manifestation (moon intentions, 369, scripting, affirmations, journal)
9. Journal (saved readings, intentions, moods, "did it come true?")

### Phases

| # | Phase | Status |
|---|---|---|
| 1 | Foundation: optional sign-in, guest flow (`/start` → `/reading`), place search, saved profiles, isometric redesign | **Done, live** (2026-12-12) |
| 2 | Readings on `/reading` (guest) and `/reading/[id]` (saved): Big 3, North Node (both house systems), all placements, moon phase, stelliums, numerology, Destiny Matrix, birth cards. Pre-written text in `src/lib/meanings.ts` | **Done, live** (2026-12-12). AI-written summary not started. Destiny Matrix wheel (`MatrixWheel.tsx`, `fullMatrix()` in `numbers.ts`: all points, purposes, 0 to 80 age line) on `dev`, not deployed (2026-12-13) |
| 3 | Compatibility: `/compatibility` (guest: you from `empress.guest`, them stored in `empress.partner`) and `/compatibility/[a]/[b]` (two saved profiles, compare form on `/home`). `src/lib/compat.ts`, `CompatReport.tsx`. AI life readings not started (needs API key decision) | **Compatibility done, live** (2026-12-12) |
| 4 | ~~Forecasts~~ | Dropped |
| 5 | Tarot (no daily pull) | |
| 6 | Manifestation and journals | |
| 7 | ~~Extras: spirituality, Learn, Chinese zodiac, Buddhism~~ | Dropped |

Note: career *timing* and the couple forecast lived in Forecasts, so they are dropped too unless Shan brings them back.

Open recommendation (not yet approved): shrink Phase 2 to a verified chart plus Shan's own profile reading, and use it for a few weeks before adding more sections.

## Architecture

- Next.js **16.5** App Router, TypeScript, `src/` dir. `cacheComponents: true` and `partialPrefetching: true` in `next.config.ts`. No Tailwind, no ESLint (removed). Plain CSS in `src/app/globals.css`.
- Read the bundled docs in `node_modules/next/dist/docs/` before writing Next code (see `AGENTS.md`). Key differences found: `middleware` is renamed **`proxy`** (`src/proxy.ts`); with Cache Components, anything that reads cookies/session must sit inside `<Suspense>` or the build fails.
- Auth: `@supabase/ssr`. Server client in `src/lib/supabase/server.ts` (`createClient`, `getUser`). `src/proxy.ts` refreshes the session, sends signed-out users away from `/home` and `/profiles/*`, and sends signed-in users from `/login`/`/signup` to `/home`. Email confirmation returns to `/auth/callback` (code exchange).
- Server actions: `src/app/auth/actions.ts` (signIn, signUp, signOut), `src/app/profiles/actions.ts` (createProfile, deleteProfile). Forms are client components using `useActionState`.
- Migration `0002_optional_full_name.sql` (makes `full_name` optional) applied 2026-12-12.
- Database (`supabase/migrations/0001_init_profiles_and_journal.sql`): `birth_profiles` and `journal_entries`, RLS on both, owner-only policies via `(select auth.uid()) = user_id`, `updated_at` triggers. Security advisor: clean.
- Routes: `/` (landing), `/start` (guest form), `/reading` (guest reading, reads `localStorage`), `/reading/[id]`, `/compatibility`, `/compatibility/[a]/[b]` (sign-in), `/login`, `/signup`, `/auth/callback`, `/home` (saved profiles; offers to save pending guest details), `/profiles/new`. Only `/home` and `/profiles/*` need sign-in.
- Browser-only components (anything reading `localStorage`) use `use(browser())` from `react-dom` inside `<Suspense>` (see `node_modules/next/dist/docs/app/guides/single-page-applications.md`).
- Birth-detail rules live in one place: `src/lib/birth.ts` (`checkBirth`), used by both the guest form and the server actions. Shared fields: `src/components/BirthFields.tsx`.
- Place search: `src/components/PlaceSearch.tsx` calls the free Open-Meteo geocoding API from the visitor's browser (no key; only the place name is sent). Returns coordinates + IANA time zone. This sandbox can't reach it: tests mock it with Playwright `page.route`.

## Calculation rules (approved)

Calculators: `src/lib/calc/astro.ts` and `src/lib/calc/numbers.ts` (ported from `tools/`), assembled by `src/lib/report.ts`. **Verified 2026-12-12 against Swiss Ephemeris 2.10 (pyswisseph, Moshier mode):** planets within 0.005°, Asc/MC/all Placidus cusps within 0.001°. Node is the mean node (true node differs up to ~1.5°); the site labels it "mean node". Birth time is converted with the place's IANA time zone for that date (`zonedToUtc`). Without a birth time: positions at local noon, no houses/Rising, and the Moon shows both signs if it changed sign that day.

**Astrology** (`tools/astro.mjs`, uses `astronomy-engine`):
- Tropical zodiac, geocentric, apparent positions.
- Houses: compute and show **both Placidus and Whole Sign**. They disagree often (Shan's North Node: 9th vs 10th; Charles's Leo stellium splits 10th/11th in Placidus).
- Birth time is local time. Convert using the place's UTC offset **on that date** (Philippines is UTC+8, no DST).
- Stellium = 3 or more planets in one sign (or house). Flag when one of them is generational (Uranus, Neptune, Pluto).
- Synastry orbs: 8 conj/opp, 7 square/trine, 5 sextile; max 5 for slow points (outer planets, node, Asc); skip outer-to-outer.
- Synastry without a birth time: that person's Moon is left out of aspects and house overlays (it can be ~7° off). Checked 2026-12-12: Shan–Charles top links Neptune opp Saturn 0.1°, Rising sextile Moon 0.5°, couple center 5.
- Transit orbs: Jupiter 2 degrees, others 1.5 degrees. Node only conjunct/opposite.

**Numerology** (`tools/numerology.py`):
- Pythagorean values. Reduce each part first, keep 11, 22, 33.
- Life Path = reduce(month) + reduce(day) + reduce(year). Mention the alternate "add all digits" method only when it differs.
- Y is a vowel when it sounds like one (default); show the alternative when it changes the result.
- Karmic debt days: 13, 14, 16, 19. Karmic lessons = numbers missing from the full birth name.
- Personal Year = reduce(month) + reduce(day) + reduce(target year), no master numbers.

**Destiny Matrix:** A = day, B = month, C = digit sum of year, D = A+B+C, E (center) = A+B+C+D; each reduced to 1-22. Full wheel: corners F=A+B, G=B+C, H=C+D, I=D+A; on each line X2 = X+E, X1 = X+X2; love/money K = C2+D2, money = C2+K, love = D2+K; age line splits each decade in eighths. Secondary points (especially love/money) vary between schools: the page says so. Shan's sample (2005-12-28): center 4, money 19, love 5. Uses **Marseille numbering: 8 = Justice, 11 = Strength**. The couple matrix (adding both people's points) is one of several competing methods. Say so.

**Tarot birth cards** (Mary Greer method): digit-sum of month+day+year down to 21 or less, then reduce again for the pair. Uses **Rider-Waite numbering: 8 = Strength, 11 = Justice**. The site must label which numbering each feature uses.

**"Your themes":** count only independent matches. Life Path and birth card come from the same digits, so they never count as a coincidence.

## Reading format (what Shan approved)

- Big 3 table, then North Node story (sign meaning, house meaning in both systems, South Node comfort zone, the lesson), then other placements in a table, then birth moon phase.
- Numerology table (number, value, meaning). Matrix table (point, arcana, meaning). Birth cards.
- Compatibility: element balance, what flows easily (closest aspects first, each with the aspect named), what's tricky with a concrete fix, house overlays, numerology table, couple matrix center, summary of strengths, watch-outs and roles.
- Forecast: overall theme with the specific signals behind it, quarter-by-quarter timeline with dates, individual year table, advice.
- Career: Midheaven, its ruler, 10th/6th/2nd/8th houses, North Node, numerology and matrix, grouped into career paths with the evidence, a "sweet spot", what won't suit, timing.
- Always end with one honest line: astrology is for reflection; real choices matter more.

## Workflow

1. Read the relevant guide in `node_modules/next/dist/docs/` before Next.js code.
2. Build locally: `npm run build`. Run: `npx next start -p 3100`. Screenshot with Playwright (preinstalled) to check the look.
3. Supabase changes: write a new numbered file in `supabase/migrations/`, apply it with the Supabase MCP `apply_migration`, then run `get_advisors` (security) and fix anything it reports.
4. Branches and deploys: Vercel is linked to `mickyla28/empress`. **Any push to `main` deploys the live site automatically**, so work and push on `dev` only. Preview deployments are turned off (Shan: screenshots are enough), so pushing `dev` deploys nothing. When Shan says "deploy": fast-forward `main` to `dev`, push `main`, apply any pending Supabase migrations, then verify. Show changes with Playwright screenshots (scale 2) sent via SendUserFile.
5. After deploying: `get_deployment` until READY, `web_fetch_vercel_url` to check pages (this sandbox cannot reach `*.vercel.app` or `*.supabase.co` directly), `get_runtime_errors`.
6. Design previews: write an HTML file, screenshot it, publish with the claude-artifacts `publish_files` tool (call `guide` first).
7. Commit with the attribution lines the session provides.

## Tools, skills and assets used

- **claude-artifacts MCP:** `guide`, `publish_files` for the style preview and font options pages.
- **Supabase MCP:** `list_organizations`, `create_project`, `apply_migration`, `get_project_url`, `get_publishable_keys`, `get_advisors`.
- **Vercel MCP:** `list_teams`, `create_project`, `update_project` (protection, region, Node), `create_deployment`, `get_deployment`, `list_deployment_events`, `web_fetch_vercel_url`, `get_runtime_errors`.
- **Playwright** (preinstalled Chromium) for screenshots of design pages and the local app.
- **astronomy-engine** (npm, dev dependency) for planet positions, eclipses and moon phase. `pyswisseph` failed to build in this sandbox.
- No Claude Code skills were invoked. Design followed the artifacts `guide` design rules.
- Mood boards (Pinterest "Dark Zen", Buddhism, Chinese font pins) were shared as images in chat. They are not saved in the repo.

### Scripts

```bash
node tools/astro.mjs natal --date 2005-12-28 --time 18:45 --utc 8 --lat 15.145 --lon 120.5887
```

```bash
node tools/astro.mjs synastry --a fixtures.local.json#shan --b fixtures.local.json#charles
```

```bash
node tools/astro.mjs transits --profile fixtures.local.json#shan --year 2027
```

```bash
python3 tools/numerology.py "FULL BIRTH NAME" 2005-12-28 --year 2027   # add --y-consonant to count Y as a consonant
```

```bash
python3 tools/numerology.py --couple 2005-12-28 2006-08-16
```

`tools/fixtures.local.json` holds the two test profiles. It is **gitignored** because it contains real people's birth data. Recreate it from `birth_profiles` if it's missing.

## Mistakes to avoid

1. **Losing the code.** Push to `mickyla28/empress` at the end of every work session; the cloud container is temporary.
2. **Building infrastructure before value.** Phase 1 shipped login with no readings. Ship something Shan can read before more plumbing.
3. **Overconfident predictions.** Don't say "2027 is your career peak". Say "astrology reads this period as...", and give the signal it's based on.
4. **Mixing tarot numberings.** An early reading called Shan's 11 birth card "Strength". It's Justice in Rider-Waite. Strength is 11 only in the matrix.
5. **Calling overlaps coincidences.** Same-source numbers (Life Path vs birth card) aren't coincidences, and with many systems some overlap is guaranteed.
6. **Changing chart maths without re-checking.** Re-run the Swiss Ephemeris comparison (install `pyswisseph` in a venv in the scratchpad; it builds from source) after any change to `src/lib/calc/astro.ts`.
7. **Traditional Chinese characters** in brush text (no glyphs in Ma Shan Zheng).
8. **Gold, Zen Old Mincho, LXGW WenKai, TikTok voice.** Rejected. The look is now set by `docs/design/templates.md`; don't mix in the old isometric palette.
9. **Assuming the sandbox can reach the live site or Supabase.** It can't. A local "fetch failed" on sign-in is the sandbox, not the app.
10. **Reading cookies outside `<Suspense>`** with Cache Components (build error). Use `proxy.ts`, not `middleware.ts`.
11. **Vercel protection:** new projects default to protecting every URL. Keep it at `prod_deployment_urls_and_all_previews` so the main site is public.
12. **Function region:** keep `sin1`, near the Singapore database. The first deploy ran in `iad1` (USA).
13. **Storing other people's birth data** (e.g. Charles) without telling them. A privacy policy is needed before the site goes public.

## Open items

- [ ] Shan: add a profile on the live site to test saving (not testable from this sandbox).
- [x] Private GitHub repo `mickyla28/empress` created and pushed.
- [ ] Shan: link the Vercel project to the repo (Vercel → empress → Settings → Git → Connect). The Vercel MCP can't re-link an existing project.
- [x] Supabase URL Configuration set; sign-in works on the live site.
- [x] Chart maths verified against Swiss Ephemeris (2026-12-12). True node still not implemented.
- [ ] Check "Empress" name and domain availability.
- [ ] Phase 2 scope decision (full vs. trimmed).

Template pass on `dev`, not deployed (2026-12-23): Inter and eyebrows gone, landing list, motion (`Motion.tsx`: fade-up once, shrinking nav, back-to-top, reduced-motion safe), `/privacy` (needs Shan's contact email), 13+ checkbox on signup (server-checked), friendly auth/profile errors, delete asks first, stricter birth-date and time-zone checks. Stress test passed: long name, script in name, 640px (200% zoom), landscape, light-mode phone, reduced motion.

Quality bar for every feature: `docs/template.md` (security, legal, stress test, anti-AI-look). Check against it before "done".

## Feature backlog (Shan, 2026-12-23). Built on `dev` 2026-12-24, not deployed.

1. **Daily reading** `/today` (guest, from `empress.guest`) and `/today/[id]` (saved profile). `src/lib/daily.ts`, `TodayView.tsx`, `src/app/today/actions.ts`. Today's sky at local noon (browser sends its date and time zone) vs the natal chart: fast planets "today", Jupiter–Pluto "in the background". Orbs: approved transit rule, plus **Moon 6°** (it moves ~13°/day). Natal Moon left out when there's no birth time. Moon sign + Whole Sign house, phase, personal day number (PY + month + day, no masters). Text: `MOON_DAY`, `PERSONAL_DAY`, `TRANSIT_TEXT/TONE` in `meanings.ts`. No tarot pull (dropped). **No "come back" hook yet**: needs an email provider (new account, Shan's call).
2. **Compatibility**: side-by-side Destiny Matrix (A–E, love, money, together = sum reduced) in `CompatReport.tsx`; share link `/c/[code]` (`src/lib/share.ts`). The code holds **results only** (first names, Sun/Moon/Rising, Life Paths, couple center, top links), never birth data, and never matrix A–C (A = birth day, B = month). Validated on the way in. Sharing needs a "we're both OK" tick. Not indexed.
3. **Story image** 1080×1920 via `next/og`: `/card?s=&m=&r=&lp=&e=&n=` (personal, button at the end of every reading) and `/c/[code]/card` (compatibility). `src/lib/story.tsx`. Fonts are subsets in `assets/fonts` (OFL; see README there). Non-Latin names won't render on the card (font subset).
4. **Number pages** `/numbers` and `/numbers/[n]` (1–22 and 33, static): numerology (deep text `NUMBER_DEEP`), karmic debt, tarot (Rider-Waite, 0–21), Destiny Matrix (Marseille, 22 = Fool), numbering note. `sitemap.ts`, `robots.ts` (private routes and `/c/` disallowed), `metadataBase` = `NEXT_PUBLIC_SITE_URL` or the vercel.app URL. Update it when a real domain is set.

Art direction (Shan, 2026-12-24): wants black-and-white Art Nouveau ink illustration (like a reference Empress card) for cards and graphics. The reference image is someone else's art and shows a real person's likeness: **don't copy or trace it**. Options: commission an illustrator, or use public-domain art (Pamela Colman Smith's 1909 tarot, Aubrey Beardsley). Slots: tarot cards (Phase 5), story-image mark (`mark` in `story.tsx`), number pages hero, landing hero art, daily reading header.

## Navigation and phone pass, batch 1 (2027-01-01, on `dev`, not deployed)

Audit first (phone 390px, slow 4G + 4x CPU): reading was 12,850px (15 phone screens) with no way to jump; tables scrolled sideways and hid meanings; 2-row nav stuck on top (13% of screen); back-to-top covered text; compatibility form ~12 screens down; broken `empress.guest` crashed /reading and /compatibility; LCP home 1.9s, today 3.3s, reading 3.9s (fonts: ~167 KB font CSS + 150–450 KB font files; batch 2).

Built:
- Nav: links in `.nav-links`; phones (≤700px) show one row with a Menu button (`NavToggle` in `NavMenu.tsx`) opening a sheet; nav slides away while scrolling down (`.nav-up`, set in `Motion.tsx`). `ReadingLink`: "My reading" when readable guest details exist, else "Start a reading". Numbers added to the nav. Profiles shows only when signed in (in `NavAccount`).
- Back-to-top shows only while scrolling up.
- Reading: at-a-glance row (`.glance`: Sun, Moon, Rising, Life Path, matrix center, birth card, each links to its section) and a sticky section bar (`SectionNav.tsx`, highlights the current section). Reference tables fold into `details.fold`: all placements, age line, body chart.
- Phone tables: `.table-wrap.stack` stacks rows (title + value on one line, text below); `.stack.trio` for title + three values (body chart, compatibility matrices). No table scrolls sideways on phones.
- Saved details are validated (`readSaved` in `ReadingView.tsx`, uses `checkBirth`); stale data shows "Let's enter your details again".
- Compatibility: `YoursShortcut` at the top for returning visitors ("Compare now" → #yours). Sample stays first.
Result: phone reading about 9,400px (−27%), desktop −21%. Batch 2 = font subsetting (speed). Batch 3 = "more interesting" options, shown to Shan first.

**Batch 2, speed (2027-01-01):** fonts are self-hosted subsets via `next/font/local` in `src/app/fonts/` (README there has the exact `pyftsubset` command and character list). Font CSS 167 KB → 9 KB; fonts per page 150–450 KB → 91–118 KB; first paint ~1.7s → ~1.1s; reading main content 3.9s → 2.5s (slow 4G, 4x CPU). Home "largest paint" is ~2.6s because it waits for the hero intro animation, not loading. **Adding a new Chinese character anywhere means re-running the subset**, or it renders in a fallback font. Deployed together with batch 1 on 2027-01-01.

## Ask the cards `/tarot` (Shan, 2027-01-01, on `dev`, not deployed)

One card from all 78, upright only. No question box (Shan, 2027-01-01): "Hold your question in your head". Pause: 30s after each draw (`empress.tarotLock` in localStorage, set at draw time so refresh can't skip it). Text in `src/lib/tarot.ts` (Shan asked for more depth, 2027-01-01): keywords, a 2–3 sentence meaning, "For your question" (love, work and money, a decision), "Try this". Picture description is the image alt text only. Result resets to the deck when you leave the page (`useLayoutEffect` cleanup, see Next `preserving-ui-state` guide). Footnote is only the reflection line (Shan). Majors use Marseille numbers (8 Justice, 11 Strength), Fool = 0, links to `/numbers/22`. Images `public/tarot/*.webp`: 1909 Pamela Colman Smith (public domain), fixed crop (number, title and frame removed), recoloured obsidian→bone with oxblood mid. Source and edits in `public/tarot/SOURCE.md`. Never use the 1971 U.S. Games scans (copyrighted). Not the dropped "daily pull": Shan asked for this on 2027-01-01.

## Moon and journal `/journal` (Shan, 2027-01-01, on `dev`)

Moon card (phase from `moonNow()` in `astro.ts`, computed on the server per request; next new and full moon), a prompt that follows the moon (`promptFor()` in `src/lib/journal.ts`: new = set an intention, waxing = take a step, full = let go and give thanks, waning = rest and reflect), textarea (1000 chars), optional mood (6 words), auto-attached date, moon phase, day energy and tarot card (from `/journal?card=<id>`, "Write about this card" on `/tarot`). "Your intention this cycle" shows the latest intention since the last new moon. **No "did it come true?"** (Shan). Guests: entries in `localStorage` `empress.journal` (max 300). Signed in: `journal_entries` table via `src/app/journal/actions.ts` (addEntry, importEntries, deleteEntry; RLS owner-only; extra fields in `data` jsonb; row mapping in `src/lib/journal-db.ts`, server-only). Signed-in users with entries on the phone get "Move to my account". Signed-in save checked by Shan on the live site (2027-01-01): entry stayed after reload. **Practices (Shan, 2027-01-01):** tabs Moon / 369 / Scripting / Affirmation on the same writer (`GUIDES`, `AFFIRM`, `SESSION_COUNT` in `journal.ts`). 369: Morning 3 / Afternoon 6 / Night 9 (picked from the local clock), live line count, session saved in `data.session`. Affirmation: one line per day energy (1–22), "Use this" fills the box. "How it works" fold per practice, with the honest line "focus practices, not guarantees". DB kind: 369 = intention, scripting/affirmation = manifestation. Profiles page "Coming next" replaced by links to Tarot and Journal. Privacy page mentions journal storage. Privacy contact email still pending (Shan suggested their work email; advised a separate address).
