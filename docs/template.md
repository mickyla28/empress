# Empress build checklist

Taken from Shan's saved TikTok tips (2026-12-23), then cleaned up and checked.
The brand look lives in `docs/design/templates.md`. This file is the quality bar.
Check every new feature against it before saying "done".

Status key: ✅ already fine · ⚠️ needs work · ➖ not needed yet (no such feature)

---

## 1. Security

| # | Rule | Empress now |
|---|------|-------------|
| 1 | No secret keys in browser code. Only the public anon key goes to the browser. | ✅ No service-role key in `src` |
| 2 | Database locked per user (RLS). Nobody can read someone else's rows. | ✅ RLS owner-only |
| 3 | Changing an id in the link must not show another person's data. | ✅ RLS blocks it. Re-test on every new route. |
| 4 | Limit login tries. | ✅ Supabase Auth rate limits. Check the settings. |
| 5 | Two-step login (2FA) available. | ⚠️ Not on. Optional for users. |
| 6 | Passwords never stored as plain text. | ✅ Supabase hashes them |
| 7 | No `/admin` page. Nobody can sign up as admin. | ✅ None exists |
| 8 | Never trust typed input. Check it on the server. | ✅ `checkBirth` checks it. Keep doing this. |
| 9 | Error messages don't tell attackers what went wrong. | ✅ Auth and profile errors are generic (2026-12-23) |
| 10 | No test accounts with weak passwords on the live site. | ⚠️ Shan to check Supabase users |
| 11 | Delete old pages and routes you don't use. | ⚠️ Audit |
| 12 | Read code before pasting it in. | Rule |
| 13 | Keep packages updated (`npm audit`). | ⚠️ Run monthly |
| 14 | Backups on. | ⚠️ Free Supabase plan has no point-in-time restore |
| 15 | File uploads: allow only image types, cap the size. | ➖ |
| 16 | Payments checked on the server, never trust the page. | ➖ |
| 17 | AI chatbot can't be talked into ignoring its rules (prompt injection). | ➖ Needed for AI readings |
| 18 | Know when someone breaks in: logs and alerts. | ⚠️ Vercel runtime errors only |

## 2. Legal (fines are per visitor, per email, per session)

| # | Rule | Empress now |
|---|------|-------------|
| 1 | Age check: users must be 13+ (COPPA, US). 16+ is safer for the EU. | ✅ Signup checkbox, checked on the server (2026-12-23) |
| 2 | Fonts self-hosted, not loaded from Google (Germany fined a site over this). | ✅ `next/font` downloads them at build. Visitors never hit Google. Do not use the `<link>` tag from `templates.md`. |
| 3 | No session replay or keystroke recording in analytics. | ✅ No analytics |
| 4 | Every marketing email has an unsubscribe link. | ➖ Needed for daily reading emails |
| 5 | Renewal terms sit right next to the pay button. | ➖ |
| 6 | Register a DMCA agent ($6) if users can upload photos. | ➖ |
| 7 | Privacy page. Birth data is personal data. | ✅ `/privacy` draft (2026-12-23). Needs a contact email. |
| 8 | Only use images you have rights to. | ⚠️ Plum art may be stock |

## 3. Stress test (does it survive real people?)

Test every feature with all of these:

- Bad or slow connection. Show loading states and don't lose input.
- Big system text size (200%).
- Close the tab right after saving. The save still lands.
- Dark mode on the phone.
- Double-tap the main button. It runs only once (disable the button while it works).
- Press back halfway through a form.
- Very long name (60+ characters). Nothing overflows.
- Rotate the phone.
- `<script>alert(1)</script>` as a name. It shows as plain text.

## 4. Design: avoid the "AI made this" look

A single item proves nothing. **Three or four together** is when people notice.

| # | AI tell | Empress now |
|---|---------|-------------|
| 1 | Cream + orange, or a purple gradient. One headline word in italics or another colour. | ✅ Own palette |
| 2 | Tiny spaced CAPITAL labels ("eyebrows") above every heading, often with a pulsing dot. | ⚠️ Yes. "Stars · Numbers · Arcana", "01 · How it works". ✅ Removed (2026-12-23) |
| 3 | Centered headline + pill badge + row of 3–4 icon cards. | ✅ Now an editorial list (2026-12-23) |
| 4 | Coloured stripe down the left of a box. | ✅ None |
| 5 | Inter font. | ⚠️ Used for buttons and nav, because the brand file says so. ✅ Now Zen Kaku Gothic New (2026-12-23) |

### Layout rules
- **Concentric corners:** inner radius = outer radius − padding − border. Never go below half the outer radius. (Empress uses 2px corners, so this barely applies.)
- **Alignment lines:** line things up on as few invisible vertical lines as possible.
- **Hierarchy:** group by relationship. Order by what the user does first. Fold minor content into accordions.
- **Design around real content.** Use real text and images plus 2–3 reference sites, not placeholders.

### Motion: pick few, keep it calm
Good fits for Empress:
- Scroll reveal: fade up, plays once.
- Sticky nav that shrinks a little.
- Soft hover feedback.
- Smooth scrolling.
- Back-to-top button on long readings.

Skip or use with care:
- Custom cursor: hurts usability.
- Magnetic button, tilt cards, cursor spotlight: fun but gimmicky. One at most.
- Frosted glass: itself now an AI tell.

All motion must respect `prefers-reduced-motion`.

## 5. Tools and skills

- `ui-ux-pro-max`: colours, font pairings and UI styles. Installed.
- Design checker for spacing and alignment ("impeccable"): not installed.
- Humanizer for copy that sounds like AI: not installed. Rule meanwhile: no "dive into", "unlock", "journey", "elevate", "seamless", "embark".
- `pptx` for real decks. Installed.
- Give 3–4 reference sites or screenshots before any redesign.
