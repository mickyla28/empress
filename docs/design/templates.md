# Empress Brand Templates

Ancient grace, quiet power. Dark zen stillness meets ornate, untamed luxury.
Use this file as the single source of truth when building any Empress page, post or component.

---

## 1. Brand essence

- **Keywords:** Sacred, Feral, Ornate, Still
- **Voice:** slow, deliberate, never loud
- **Rule of thumb:** Dark Zen controls layout and space. Patterns and ornament are accents. One ornament per view.

### Themes
| Theme | What it means |
|---|---|
| Dark Zen | Stillness, negative space, shoji light, incense calm, porcelain against black |
| Feral Luxe | Leopard orchids and zebra grain. The wild, kept elegant and in check |
| Sacred Ornament | Carved tiles, wrought iron arches, silver filigree rings and lace |
| Botanical Mystic | X-ray orchids, blossom, dragonflies. Light finding its way through dark |

---

## 2. Colours

| Name | Hex | Role | Share |
|---|---|---|---|
| Obsidian | `#0E0D0C` | Main background | 60% |
| Bone | `#EDE6D8` | Text and light areas | 20% |
| Dusk Plum | `#3E3239` | Cards and surfaces | 10% |
| Orchid Mauve | `#B79AA8` | Script, highlights, active states | 4% |
| Oxblood | `#5C2A33` | Buttons, CTAs, 女帝 mark | 3% |
| Antique Silver | `#A9A49C` | Hairlines, icons, labels | 2% |
| Carved Bronze | `#7A5A43` | Ornament, borders | 1% |
| Moss Velvet | `#4C5638` | Rare accent only | rare |
| Hairline | `#3A3532` | Dividers on dark | as needed |

Never use pure white `#FFFFFF`.

---

## 3. Typography

| Use | Font | Notes |
|---|---|---|
| Logo and brush characters (女帝, 爱, 星) | Ma Shan Zheng | Wordmark and brush characters only |
| Headings | ZCOOL XiaoWei | Section titles, card titles, numbers |
| Paragraph text | Zen Kaku Gothic New | 16 to 18px, Light 300 or Regular 400, line height 1.65 |
| Buttons, menu, small labels | Inter Medium | 12px, uppercase, 0.28em to 0.32em tracking |
| Accent | Pinyon Script | One line per page, never body copy |

### Google Fonts link
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=ZCOOL+XiaoWei&family=Zen+Kaku+Gothic+New:wght@300;400;500&family=Inter:wght@400;500&family=Pinyon+Script&display=swap" rel="stylesheet">
```

### Type scale
| Token | Size |
|---|---|
| Wordmark | 120 to 168px |
| H1 | 72px |
| H2 | 44px |
| H3 / card title | 22 to 26px |
| Body | 16 to 18px |
| Label | 12px |
| Script accent | 40 to 48px |

---

## 4. Design tokens (CSS)

```css
:root {
  /* colour */
  --obsidian: #0E0D0C;
  --bone: #EDE6D8;
  --dusk-plum: #3E3239;
  --orchid-mauve: #B79AA8;
  --oxblood: #5C2A33;
  --antique-silver: #A9A49C;
  --carved-bronze: #7A5A43;
  --moss-velvet: #4C5638;
  --hairline: #3A3532;

  /* type */
  --font-logo: 'Ma Shan Zheng', cursive;
  --font-heading: 'ZCOOL XiaoWei', serif;
  --font-body: 'Zen Kaku Gothic New', sans-serif;
  --font-ui: 'Inter', sans-serif;
  --font-script: 'Pinyon Script', cursive;

  /* shape */
  --radius: 2px;
  --radius-arch: 999px 999px 2px 2px;
  --line: 1px solid var(--hairline);
  --line-silver: 1px solid var(--antique-silver);

  /* space */
  --space-xs: 8px;
  --space-sm: 16px;
  --space-md: 28px;
  --space-lg: 64px;
  --space-xl: 80px;
}

body {
  margin: 0;
  background: var(--obsidian);
  color: var(--bone);
  font-family: var(--font-body);
  font-weight: 300;
  line-height: 1.65;
}
```

### Tailwind config (optional)
```js
theme: {
  extend: {
    colors: {
      obsidian: '#0E0D0C', bone: '#EDE6D8', plum: '#3E3239',
      mauve: '#B79AA8', oxblood: '#5C2A33', silver: '#A9A49C',
      bronze: '#7A5A43', moss: '#4C5638', hairline: '#3A3532',
    },
    fontFamily: {
      logo: ['"Ma Shan Zheng"', 'cursive'],
      heading: ['"ZCOOL XiaoWei"', 'serif'],
      body: ['"Zen Kaku Gothic New"', 'sans-serif'],
      ui: ['Inter', 'sans-serif'],
      script: ['"Pinyon Script"', 'cursive'],
    },
    borderRadius: { DEFAULT: '2px', arch: '999px 999px 2px 2px' },
  },
}
```

---

## 5. Component templates

### Section header
```html
<div class="section-head">
  <h2>Section Title</h2>
  <p class="label">01 · Category</p>
</div>
```
```css
.section-head { display:flex; justify-content:space-between; align-items:baseline; }
.section-head h2 { font-family:var(--font-heading); font-size:44px; font-weight:400; margin:0; }
.label { font-family:var(--font-ui); font-size:12px; letter-spacing:.32em; text-transform:uppercase; color:var(--antique-silver); margin:0; }
```

### Buttons
```css
.btn {
  font-family: var(--font-ui); font-weight:500; font-size:12px;
  letter-spacing:.28em; text-transform:uppercase;
  padding:16px 28px; border-radius:var(--radius); cursor:pointer;
}
.btn-primary { background:var(--oxblood); color:var(--bone); border:none; }
.btn-ghost { background:transparent; color:var(--bone); border:var(--line-silver); }
```

### Arch card (signature shape)
```html
<div class="arch-card">
  <p class="label" style="color:var(--orchid-mauve)">Card</p>
  <h3>The Empress</h3>
  <p class="meta">III · Abundance</p>
</div>
```
```css
.arch-card {
  background:var(--dusk-plum); border:var(--line-silver);
  border-radius:var(--radius-arch); padding:20px;
  display:flex; flex-direction:column; justify-content:flex-end; gap:6px;
  min-height:240px;
}
.arch-card h3 { font-family:var(--font-heading); font-size:22px; margin:0; }
```

### Theme card
```css
.theme-card { background:var(--dusk-plum); padding:28px; display:flex; flex-direction:column; gap:10px; }
```

### Tag chip
```css
.chip {
  border:var(--line-silver); padding:8px 16px;
  font-family:var(--font-ui); font-size:12px; letter-spacing:.24em; text-transform:uppercase;
}
```

### Hero / wordmark
```html
<header class="hero">
  <p class="label">Brand · Volume I</p>
  <div class="wordmark">
    <h1>Empress</h1><span class="hanzi">女帝</span>
  </div>
  <p class="script">ancient grace, quiet power</p>
</header>
```
```css
.wordmark { display:flex; align-items:center; gap:40px; }
.wordmark h1 { font-family:var(--font-logo); font-weight:400; font-size:168px; letter-spacing:.08em; line-height:1; margin:0; }
.hanzi { font-family:var(--font-logo); font-size:120px; color:var(--oxblood); line-height:1; }
.script { font-family:var(--font-script); font-size:46px; color:var(--orchid-mauve); margin:0; }
```

### Destiny Matrix wheel style
- Silver hairline rings (`--antique-silver`, 1px) on Obsidian
- Two overlapping squares (octagram) inside the rings
- Active point: Orchid Mauve stroke, Oxblood fill
- Numbers in ZCOOL XiaoWei

---

## 6. Patterns

| Pattern | Colours | Use for |
|---|---|---|
| Leopard Bloom | Bone ground, dark brown and rust spots | Feature panels, packaging, one hero per page |
| Zebra Grain | Bone ground, near-black stripes | Dividers, borders, thin bands only |
| Iron Arch | Obsidian ground, silver line | Frames, nav dividers |
| Carved Tile | Bronze ground, cream rosettes | Footers, low-opacity backgrounds, cards |
| Shoji Shadow | Rice paper `#D9D2C0`, dark grid and branch shadow | Light sections, about pages |

Max two patterns per screen. Never stack two patterns side by side.

---

## 7. Motifs and icons

1.5px Antique Silver line icons, no fill:
Arch gate · Folding fan · Dragonfly · Orchid · Lotus · 星 brush character

---

## 8. Imagery

- Low key, high contrast, lit like candlelight
- Subjects isolated on black: orchids, porcelain, silver jewellery, incense, lace, folding fans
- Warm shadows, muted colour, grain allowed
- Crop images into arches
- People shown from behind or in fragments (hands, silhouettes), never posed smiles
- X-ray or line-art botanicals in Mauve or Bone may overlay dark imagery

---

## 9. Rules

**Do**
- Leave generous black space
- One ornament or pattern per view
- Use 1px silver hairlines
- Use script once per page, max
- Corners: 2px or a full arch, nothing in between

**Avoid**
- Pure white
- Bright saturated colour
- Gradients and glows
- More than two patterns on one screen
- Rounded bubbly UI
- Emoji

---

## 10. Page template skeleton

```html
<body>
  <nav class="nav"><!-- Inter labels, silver hairline bottom border --></nav>
  <header class="hero"><!-- wordmark + 女帝 + script line --></header>
  <section><!-- section-head + content on Obsidian --></section>
  <section class="light"><!-- Shoji Shadow or Bone ground, dark text --></section>
  <section><!-- arch cards in a grid --></section>
  <footer><!-- Carved Tile at low opacity, labels --></footer>
</body>
```

Spacing between sections: 64 to 80px. Page padding: 80px desktop, 24px mobile.
