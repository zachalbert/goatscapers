# 🐐 GoatScapers Design Language — "Sprout"

The official visual system for GoatScapers. This is the source of truth for how the product looks, sounds, and feels. When building any new screen or component, pull values from here — don't invent new ones. Pairs with [`PLAN.md`](./PLAN.md) (product + roadmap).

> **In one line:** Bold, warm, and toy-like. Chunky rounded type, thick ink outlines, and playful "sticker" shadows — friendly enough to make lawn care fun, trustworthy enough to invite animals onto your property.

---

## 1. Brand personality & voice

**Personality:** Playful, warm, a little cheeky — but genuinely helpful and reassuring. The friendly neighborhood service with a sense of humor, not a corporate SaaS.

**Voice & tone**
- Plain-spoken and upbeat. Short sentences. Active voice.
- Lean into gentle goat/lawn humor where it doesn't get in the way of clarity ("Mow nothing," "give your mower the day off").
- Reassuring about the real-world stuff (animals, your yard, your time).
- **Sentence case everywhere** — headings, buttons, labels, nav. No Title Case, no ALL CAPS (except tiny eyebrow labels if ever needed).

**Microcopy guardrails:** GoatScapers has its own playful voice — it does **not** use LaunchDarkly's product voice. But per Zac's global preference, when writing final on-screen copy, still sanity-check the *universal* parts of the LaunchDarkly content guidelines: **accessibility, grammar & mechanics, and sentence-case formatting**. Keep the brand voice goat-specific.

---

## 2. Logo

| Asset | Path | Use |
|---|---|---|
| Primary mark (vector) | `public/logo.svg` | Everywhere — header, badges, favicon. Crisp at any size. |
| Source vector | `assets/brand/logo.svg` | Master copy. |
| Original raster | `assets/brand/logo-original.png` | Reference only. |
| Favicon | `src/app/icon.svg` | Browser tab icon (the goat). |

**Rules**
- The mark is a green goat-in-a-circle. **Green is `#288828`** (see palette) — this is the canonical brand green; UI green matches it.
- Keep clear space around it (≈ 25% of its width). Don't recolor, rotate, stretch, or add effects to the mark itself.
- On white/light backgrounds use as-is. On the brand green or dark backgrounds, place it inside a **white circular badge** (see the hero visual pattern).
- Wordmark: **"Goat"** in ink + **"Scapers"** in brand green, set in the display font (Fredoka), `font-semibold`.

---

## 3. Color palette

Defined as CSS variables in `src/app/globals.css` and exposed as Tailwind utilities (`bg-brand`, `text-muted`, etc.).

| Token | Hex | Tailwind | Role |
|---|---|---|---|
| `--background` | `#F1FBE2` | `bg-background` | Soft mint page background |
| `--foreground` | `#16351C` | `text-foreground` | **Ink** — primary text **and every outline/shadow** |
| `--brand` | `#288828` | `bg-brand` / `text-brand` | Primary green (matches logo). Primary buttons, links, accents |
| `--brand-dark` | `#1F6B1F` | `*-brand-dark` | Hover/pressed green |
| `--brand-light` | `#DFF3D2` | `bg-brand-light` | Tinted fills, selected states, step badges |
| `--accent` | `#FFC93C` | `bg-accent` | **Sun yellow** — highlights, secondary CTAs, stars |
| `--accent-dark` | `#E9A81E` | `*-accent-dark` | Yellow hover |
| `--muted` | `#3D5340` | `text-muted` | Secondary/body text |
| `--surface` | `#FFFFFF` | `bg-surface` | Cards, sheets, chips |
| `--border` | `#16351C` | `border-border` | The signature bold ink outline (same as ink) |

**Usage & ratios**
- Green is the workhorse; yellow is the **spark** — use it sparingly for emphasis (one highlight per view, star ratings, the secondary CTA). Too much yellow tips into caution-tape territory.
- **Contrast rules that must hold:**
  - White text is only for **on-green** surfaces (`#288828`; ≈ 4.5:1, passes AA). Never white text on yellow.
  - Text on **yellow** (`#FFC93C`) is always **ink** (`#16351C`) — high contrast, on-brand.
  - Body copy is `--muted` on mint/white; never lighter than that for text.

---

## 4. Typography

Loaded (self-hosted, no layout shift) via `next/font/google` in `src/app/layout.tsx`; mapped to Tailwind in `globals.css`.

| Role | Font | Utility | Notes |
|---|---|---|---|
| Display / headings | **Fredoka** | `font-display` | Chunky, rounded, playful. Wordmark, `h1`–`h3`, chips, step numerals. Weight `font-semibold` (600). |
| Body / UI | **Nunito** | default (`font-sans`) | Warm, friendly, legible. Body `font-medium` (500); labels/buttons `font-bold` (700). |

**Scale (Tailwind)**
- Hero `h1`: `text-6xl sm:text-7xl`, `leading-[0.95]`, `tracking-tight`.
- Section `h2`: `text-4xl sm:text-5xl`, `tracking-tight`.
- Card `h3`: `text-2xl`.
- Body: `text-lg` (hero), `text-base` (cards).
- **Signature move:** highlight a key phrase by placing a rotated yellow bar *behind* it (see hero "Mow nothing"). Use once per view, max.

---

## 5. The Sticker System (signature style)

This is what makes GoatScapers recognizable. Every raised/interactive surface — buttons, cards, chips, the hero visual — uses the same recipe:

1. **A 2px ink outline:** `border-2 border-border`
2. **A hard offset shadow** (0 blur, ink color): `shadow-[Npx_Npx_0_0_var(--foreground)]`
3. **Generous rounding** (see §6)

**Shadow depth by element** (bigger = more prominent):
| Element | Resting | Hover |
|---|---|---|
| Buttons, chips | `shadow-[4px_4px_0_0_…]` → `[5px_5px_0_0_…]` | shrink 2px + `translate-x-0.5 translate-y-0.5` |
| Cards | `shadow-[6px_6px_0_0_…]` | (static) |
| Hero visual / CTA block | `shadow-[10px_10px_0_0_…]` | — |

- Shadow color is **ink** (`var(--foreground)`) by default. Accent variants use brand or yellow (`var(--brand)` / `var(--accent)`) for the white secondary button and small badges.
- **Interaction:** buttons "press into" the page on hover — reduce the shadow and nudge the element toward it by the same amount. Never remove the outline.

**Playful tilt:** small elements (eyebrow chips, rating badges) get a slight rotation (`-rotate-2`, `rotate-[-8deg]`, `rotate-[10deg]`) to feel sticker-like. Never tilt body text or primary buttons.

---

## 6. Shape, spacing & layout

- **Radius:** pills = `rounded-full` (buttons, chips); cards = `rounded-[1.75rem]`; large blocks/visual = `rounded-[2rem]`–`rounded-[2.5rem]`; icon tiles = `rounded-2xl`.
- **Container:** `mx-auto w-full max-w-6xl px-5`. Sections separate with vertical padding (`pb-20`/`pb-24`).
- **Mobile-first & responsive (non-negotiable — must work on laptop *and* phone):**
  - Base styles target ~390px phones. Layout stacks single-column.
  - `sm` (640px): multi-column card grids (`sm:grid-cols-3`), buttons go inline (`sm:flex-row`).
  - `md` (768px): two-column hero (`md:grid-cols-2`), full nav appears.
  - Always verify at **390px and 1440px** before calling a screen done.
- **Ambient blobs:** large, low-opacity blurred circles (`bg-accent/25`, `bg-brand/15`, `blur-3xl`) behind content for warmth. Keep `pointer-events-none` and behind everything (`-z`).

---

## 7. Component patterns

**Primary button** (green sticker):
```
rounded-full border-2 border-border bg-brand px-7 py-3.5 text-base font-bold text-white
shadow-[5px_5px_0_0_var(--foreground)]
transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--foreground)]
```
**Secondary button** (white sticker, yellow shadow): same, but `bg-surface text-foreground shadow-[…var(--accent)]`.

**Eyebrow chip:** `rounded-full border-2 border-border bg-surface px-4 py-2 font-display text-sm font-semibold shadow-[3px_3px_0_0_var(--brand)]`, often `-rotate-2`, with a leading `lucide` icon.

**Card:** `rounded-[1.75rem] border-2 border-border bg-surface p-7 shadow-[6px_6px_0_0_var(--foreground)]`.

**Icon tile:** `flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-border` with `bg-brand` or `bg-accent`, containing a **white** `lucide` icon.

---

## 8. Iconography, motion & imagery

- **Icons:** [`lucide-react`](https://lucide.dev). Consistent stroke. White on colored icon tiles; `text-brand` inline. Favorites so far: `Leaf`, `Sparkles`, `Clock3`, `Star`, `Wind`, `Recycle`, `ArrowRight`.
- **Motion (CSS-only, in `globals.css`):** `animate-fade-up` (staggered hero reveal via inline `animationDelay`), `animate-float` (goat badge), `animate-sway` (leaves). **All motion respects `prefers-reduced-motion`.** Keep it subtle and playful — never block interaction.
- **Illustration:** the goat mark in a white circular badge is the hero. Layered organic "hill" SVGs (in brand greens) may sit behind it. Prototype uses no external photos — everything is self-contained so it never breaks in the field. Emoji (🐐 🌿) are used sparingly for warmth in copy/badges.

---

## 9. Accessibility

- Maintain the contrast rules in §3 (white only on green; ink on yellow).
- Tap targets ≥ 44px (buttons are `py-3.5`+ and full-width on mobile).
- Use semantic HTML (`header`/`main`/`section`/`nav`/`ol`/`footer`) and real `alt` text (decorative images get `alt=""`).
- Honor reduced-motion (already wired).
- Don't rely on color alone — pair color with icon/label.

---

## 10. Where it lives in code

| Concern | File |
|---|---|
| Color tokens + motion + grain | `src/app/globals.css` (`:root` vars + `@theme inline`) |
| Fonts (Fredoka, Nunito) | `src/app/layout.tsx` |
| Homepage reference implementation | `src/app/page.tsx` |
| Shared UI (grows over time) | `src/components/` |

**Tailwind v4 note:** there is **no `tailwind.config.ts`**. Add/adjust tokens in `globals.css` (`:root` for the value, `@theme inline` to expose a `--color-*`/`--font-*` utility). Reference ink shadows/borders as `var(--foreground)` in arbitrary utilities.

---

## 11. Best practices for brand consistency

1. **Tokens over hardcoded values.** Use `bg-brand`, `text-muted`, `border-border`, etc. The only sanctioned "magic" values are the sticker **shadow offsets** (e.g. `shadow-[6px_6px_0_0_var(--foreground)]`) — and even those reference the ink token for color.
2. **The sticker recipe is a set, not a menu.** Outline + hard shadow + rounding always travel together. A card with a shadow but no ink border (or vice-versa) looks broken.
3. **One spark per view.** Yellow highlights, a single rotated badge, one highlighted phrase — restraint keeps it playful, not chaotic.
4. **Sentence case, always.**
5. **Reuse before rebuild.** Copy an existing button/card/chip pattern (§7) rather than restyling from scratch. When a pattern repeats 3×, extract it to `src/components/`.
6. **Mobile + laptop, every time.** Verify at 390px and 1440px. The design must never read as "mobile-only" on a laptop.
7. **`design.md` is the source of truth.** If you must deviate (new color, new font, new shadow depth), update this file in the same change and note why.

### New-screen checklist
- [ ] Uses tokens from §3, fonts from §4, sticker recipe from §5.
- [ ] Sentence case; copy in the GoatScapers voice (§1).
- [ ] Works at 390px and 1440px.
- [ ] Contrast rules hold; semantic HTML; reduced-motion respected.
- [ ] New repeated patterns extracted to `src/components/`.
- [ ] Any deviation documented here.
