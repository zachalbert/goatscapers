# 🐐 GoatScapers — Prototype Plan

> **Tagline:** *Yardwork with Horns.*
> **What it is:** A field-test prototype for an app that lets eco-conscious homeowners rent goats to mow their lawns.

---

## 📍 Current Status (read this first)

| | |
|---|---|
| **Current phase** | **Visual direction LOCKED (Sprout).** Home screen rebuilt in it; design system documented in [`design.md`](./design.md). Next up: Phase 4 (Create account). |
| **Last updated** | 2026-07-07 |
| **Last session did** | Explored 3 more homepage directions; Zac chose **Sprout**. Promoted it to the official `/` and the app-wide design system (fonts + tokens), kept the `/explore/*` alternatives, and wrote `design.md`. Verified on desktop + mobile. |
| **Next action** | Build Phase 4 (Create account) in the Sprout language (see `design.md`). Optionally push to `main` to deploy. |
| **Live URL** | _(none yet — auto-deploys when you push to `main`; Vercel is connected)_ |
| **GitHub repo** | `git@github.com:zachalbert/goatscapers.git` (public) |
| **Run locally** | `npm run dev` → `http://localhost:3000` (phone on same Wi-Fi: `http://192.168.4.52:3000`) |

**Full task tracker is at the bottom → [§11 Phase Tracker](#11-phase-tracker).** Keep it updated at the end of every session.

---

## How to use this document

- **If you're a human (Zac):** The parts you act on are [§9 Setup Walkthrough](#9-setup--deployment-walkthrough-beginner-friendly) and [§10 How to Test](#10-how-to-test-what-you-build). Everything else is context that keeps the build faithful across sessions.
- **If you're an LLM in a later session:** This is your source of truth. Read [§1–§8](#1-product-overview) before building. When Zac gives detailed direction for a screen, fold it into the relevant [§5 screen spec](#5-screen-specifications) and check off work in [§11](#11-phase-tracker). Follow [§12 Conventions](#12-conventions-for-future-sessions).

---

## 1. Product Overview

**GoatScapers** is a two-sided idea — homeowners rent grazing goats to clear/mow their lawns naturally. This prototype tests **only the homeowner (renter) side** as a clickable concept, so Zac can put it in front of real people and learn whether the experience resonates.

- **The problem:** Mowing is a chore. Gas mowers are noisy and burn fuel. Some homeowners want a greener, lower-effort option — and goats are a genuinely real, delightful solution.
- **Who it's for:** Eco-conscious homeowners who have no time or interest in mowing their own lawns.
- **The pitch:** Book a goat (or a small herd) the way you'd book a rideshare or a cleaner. They show up, they graze, your lawn gets shorter, and it's carbon-friendly and charming.
- **Why a prototype:** We're validating desirability and the core flow (discover → book → rate), **not** building a real marketplace, payments, or goat logistics.

### Voice & tone
Warm, playful, and a little cheeky — but still trustworthy (people are inviting animals onto their property). Think "friendly neighborhood service with a sense of humor," not "corporate SaaS." Lean into gentle goat puns where they don't get in the way of clarity. Keep it plain-spoken and reassuring.

> **Note on UI copy:** GoatScapers has its own playful brand voice, so this prototype does **not** adopt LaunchDarkly's product voice. When we write final on-screen microcopy in later sessions, we'll still sanity-check the *universal* parts of Zac's content guidelines (accessibility, grammar/mechanics, sentence-case formatting) — just not the brand-voice parts. See [§12](#12-conventions-for-future-sessions).

---

## 2. Prototype Goals & Non-Goals

### Goals (what success looks like)
- A **clickable, believable** homeowner experience covering: create account → browse & book a goat → confirmation → rate a goat.
- **Runs in any browser** and **feels native on a phone** (mobile-first, responsive).
- **Deployable via a single link** that anyone can open, so Zac can test in the field.
- Faithful to the brand (logo, green palette, playful-but-trustworthy tone).

### Non-Goals (explicitly out of scope for the prototype)
- ❌ Real backend, database, or API. **All data is mock/fake.**
- ❌ Real authentication. The "Create account" screen is a **simulated** form — no real credentials collected or stored.
- ❌ Real payments, real goats, real scheduling, maps/GPS, or the goat-owner (supply) side.
- ❌ Data persistence across sessions. **State lives in the browser and may reset on refresh** — that's fine for a concept test.
- ❌ Accounts, analytics, or in-app feedback capture. Zac observes/interviews testers directly.

> These non-goals are deliberate. They keep the build fast and cheap so we can iterate on the *idea*. If field testing proves the concept, a follow-up project can add real infrastructure.

### Field-test success criteria
A tester can, on their own phone, open the link and complete the full flow (account → book a goat → see confirmation → rate a goat) without confusion, and come away understanding and reacting to the concept.

---

## 3. Brand & Design System

> ⚠️ **Superseded by [`design.md`](./design.md) (direction: Sprout, locked Session 3).** That file is the authoritative design system — palette, type, the sticker style, components, and consistency rules. The summary below is kept for context but `design.md` wins on any conflict.

The design system is what keeps every screen faithful. When building mockups, pull colors, type, and tone from `design.md` — don't invent new ones.

### Logo & assets
| File | Use |
|---|---|
| `assets/brand/logo.svg` | **Primary logo** — vector, crisp at any size, transparent background. Green goat head in a circle with grass. Use in header, splash, favicon source. |
| `assets/brand/logo-original.png` | Original raster (1254×1254). Keep as reference; prefer the SVG everywhere. |

In Phase 1, copy the SVG into the app's `public/` folder and generate a favicon/app icon from it.

### Color palette
Primary green was sampled directly from the logo: **`#288828`** (`rgb(40,136,40)`).

| Token | Hex | Use |
|---|---|---|
| `brand` (primary) | `#288828` | Primary buttons, links, logo, key accents |
| `brand-dark` | `#1F6B1F` | Hover/active/pressed states of primary |
| `brand-light` | `#E8F5E8` | Tinted backgrounds, selected states, subtle fills |
| `accent` (hay/amber) | `#F2B233` | Star ratings, highlights, secondary "delight" accent |
| `ink` (text) | `#1C2A1C` | Primary text (warm near-black with a green undertone) |
| `muted` | `#6B7A6B` | Secondary text, captions |
| `surface` | `#FFFFFF` | Cards, sheets |
| `background` | `#F7FAF5` | App background (faint warm green-white) |
| `border` | `#E2E8E0` | Dividers, card borders |
| `success` | `#288828` | Confirmations (reuse brand green) |
| `warning` | `#F2B233` | Warnings |
| `error` | `#D64545` | Errors, destructive |

Neutrals: prefer **warm** grays (Tailwind `stone`) over cool ones, to match the natural/earthy feel.

### Typography _(locked Session 3 — see `design.md` §4)_
- **Headings / display:** **Fredoka** (chunky, rounded, playful) via `font-display`.
- **Body / UI:** **Nunito** (warm, legible) — default `font-sans`.
- Loaded via `next/font/google` in `src/app/layout.tsx`; mapped to `--font-display` / `--font-sans` in `globals.css`.
- Sentence case for almost everything (headings, buttons, labels).

### Look & feel
- **Rounded and soft:** generous border-radius (`rounded-xl`/`rounded-2xl`), soft shadows, comfortable padding. Friendly, not sharp/corporate.
- **Photography:** warm, natural, real goats + green lawns. Use royalty-free placeholder goat imagery for the prototype (e.g., Unsplash). Note sources in code comments.
- **Iconography:** `lucide-react` (ships with shadcn/ui). Rounded, consistent stroke.
- **Mobile-first:** design every screen for a ~390px-wide phone first, then let it scale up gracefully to desktop.
- **Motion:** subtle and playful — gentle transitions, a little bounce on confirmations. Never blocking.

---

## 4. Information Architecture & Screen Map

Zac requested 3 core screens. To make the flow feel real end-to-end, we add two lightweight **glue** screens (Home and Confirmation). Total = 5 screens for v1.

```
                ┌─────────────┐
                │   Home /    │   (glue) landing + value prop + "Get started"
                │   Landing   │
                └──────┬──────┘
                       │
                ┌──────▼──────┐
                │   Create    │   simulated sign-up
                │   account   │
                └──────┬──────┘
                       │
                ┌──────▼──────────┐
                │  Choose & book  │   browse goats → goat detail → booking form
                │    a goat       │
                └──────┬──────────┘
                       │
                ┌──────▼──────┐
                │  Booking    │   (glue) success + summary
                │ confirmation│
                └──────┬──────┘
                       │
                ┌──────▼──────┐
                │  Rate a     │   star rating + comment on the goat
                │  goat       │
                └─────────────┘
```

**Navigation:** A persistent top app bar (logo + minimal nav). On mobile, primary actions live in the screen body / a bottom-anchored button rather than a hidden hamburger where possible.

---

## 5. Screen Specifications

Each screen below has a **high-level spec now**. Zac will provide **detailed direction per screen in follow-up prompts** — when that arrives, expand the matching section and mark it `DETAIL LOCKED`.

Legend: `HIGH-LEVEL` = placeholder awaiting Zac's detail · `DETAIL LOCKED` = finalized.

### 5.1 Home / Landing — `HIGH-LEVEL` (glue)
- **Purpose:** Communicate the concept in 5 seconds and get the user into the flow.
- **Key elements:** Logo, tagline "Yardwork with Horns," a hero image (goat on a lawn), one-line value prop, primary CTA ("Get started" → Create account), 2–3 "why goats" benefit points (eco, effortless, delightful).
- **States:** Static.

### 5.2 Create account — `HIGH-LEVEL`
- **Purpose:** Simulated sign-up so the rest of the flow feels personalized.
- **Key elements:** Name, email, password (or a "continue with email" simulated path), address (used later for the booking estimate). A primary "Create account" button that just advances. Link to "log in" (can be non-functional/simulated).
- **Behavior:** No validation beyond basic "field not empty" niceties; **no real auth, nothing stored server-side.** May keep the entered name in browser state to greet the user later.
- **States:** Empty, filled, (optional) inline "looks good" affirmations.

### 5.3 Choose & book a goat — `HIGH-LEVEL` (the core screen)
Likely three sub-views:
1. **Browse (goat list):** Cards for 4–6 sample goats. Each card: photo, name, breed, "clears up to X sq ft," daily rate, star rating, availability badge.
2. **Goat detail:** Bigger photo, personality/bio, stats, reviews snippet, "Book this goat" CTA.
3. **Booking form:** Capture **address** (prefilled from sign-up if available), **date**, and **lawn size** → show a **price estimate** → **Confirm booking**.
- **Behavior:** All mock. Selecting a goat + submitting the form advances to Confirmation. Price estimate can be a simple function of lawn size × rate.
- **States:** List (available vs. "booked/unavailable"), detail, form empty/filled, estimate shown.

### 5.4 Booking confirmation — `HIGH-LEVEL` (glue)
- **Purpose:** Payoff moment — reassure the booking "worked."
- **Key elements:** Success illustration/animation, summary (which goat, date, address, estimate), a friendly confirmation message, CTA to "Rate your experience" (jumps to Rate screen for demo purposes) and/or "Back home."
- **States:** Static success.

### 5.5 Rate a goat — `HIGH-LEVEL`
- **Purpose:** Capture post-service feedback on the goat.
- **Key elements:** The goat being rated (photo + name), a **star rating** (1–5, amber stars), an optional comment field, submit button, and a thank-you state.
- **Behavior:** Mock submit → thank-you confirmation. Nothing stored beyond browser state.
- **States:** Empty (no stars), rating selected, submitted/thank-you.

---

## 6. Data Model (mock)

All data is hard-coded/mock, kept in a `lib/mock-data.ts` (or similar). Suggested TypeScript shapes:

```ts
type Goat = {
  id: string;
  name: string;          // playful, e.g. "Vincent van Goat"
  breed: string;         // e.g. "Nigerian Dwarf"
  photoUrl: string;      // placeholder image
  bio: string;           // short personality blurb
  clearsSqFt: number;    // coverage capability, e.g. 2000
  dailyRate: number;     // USD/day, e.g. 45
  rating: number;        // 0–5, e.g. 4.8
  reviewCount: number;
  available: boolean;
  temperament: string[]; // e.g. ["gentle", "great with kids"]
};

type User = {           // simulated, lives in browser state only
  name: string;
  email: string;
  address?: string;
};

type Booking = {
  id: string;
  goatId: string;
  address: string;
  date: string;          // ISO date
  lawnSqFt: number;
  estimateUsd: number;
};

type Rating = {
  bookingId: string;
  goatId: string;
  stars: number;         // 1–5
  comment?: string;
};
```

### Sample goats (starter set — refine freely)
| Name | Breed | Clears | Rate/day | ★ |
|---|---|---|---|---|
| Vincent van Goat | Nigerian Dwarf | 1,500 sq ft | $40 | 4.9 |
| Billy the Kid | Boer | 3,000 sq ft | $55 | 4.7 |
| Nanny McPhee | Alpine | 2,500 sq ft | $50 | 4.8 |
| Notorious G.O.A.T. | Nubian | 3,500 sq ft | $60 | 5.0 |
| Ferdinand | Pygmy | 1,000 sq ft | $35 | 4.6 |

Price estimate suggestion: `estimate = ceil(lawnSqFt / goat.clearsSqFt) × goat.dailyRate` (i.e., days needed × rate), with a friendly minimum.

---

## 7. Technical Architecture

Chosen for the smoothest beginner path to a shareable, mobile-friendly link.

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | shadcn/ui's canonical setup; made by Vercel → one-click deploy; excellent docs. |
| Styling | **Tailwind CSS** | Your preferred stack; utility-first, fast to iterate. |
| Components | **shadcn/ui** (+ `lucide-react` icons) | Your preferred stack; accessible, copy-in components you fully own. |
| State | **React state + Context** (add `zustand` only if it gets unwieldy) | No backend needed; simple client state carries the mock flow. Optionally mirror to `localStorage` for nicer demos. |
| Hosting | **Vercel** (connected to GitHub `main`) | Your preferred stack; auto-deploys on push; free preview URLs per branch. |
| Source control | **GitHub** | Your preferred stack; source of truth Vercel deploys from. |

**Rendering:** Mostly client-rendered interactive screens (`"use client"`), since the flow is stateful and mock. No server data fetching needed.

**Mobile:** Responsive, mobile-first. Optionally add a web app manifest + icons so testers can "Add to Home Screen" for an app-like feel (nice-to-have, Phase 8).

**Routing (App Router):**
```
/                    → Home / Landing
/signup              → Create account
/goats               → Browse & book (list)
/goats/[id]          → Goat detail
/goats/[id]/book     → Booking form
/confirmation        → Booking confirmation
/rate/[goatId]       → Rate a goat
```

---

## 8. Repository & File Structure (target after Phase 1–2)

```
goatscapers/
├── PLAN.md                     ← this document (source of truth)
├── .gitignore
├── package.json
├── next.config.ts
├── postcss.config.mjs          ← Tailwind v4 (no tailwind.config.ts; tokens live in globals.css)
├── components.json             ← shadcn config (added when shadcn is initialized)
├── public/
│   ├── logo.svg                ← copied from assets/brand/
│   └── favicon / app icons
├── assets/brand/               ← source brand files (logo.svg, logo-original.png)
├── src/
│   ├── app/
│   │   ├── layout.tsx          ← root layout, fonts, app bar
│   │   ├── globals.css         ← Tailwind + shadcn CSS vars (brand tokens)
│   │   ├── page.tsx            ← Home
│   │   ├── signup/page.tsx
│   │   ├── goats/page.tsx
│   │   ├── goats/[id]/page.tsx
│   │   ├── goats/[id]/book/page.tsx
│   │   ├── confirmation/page.tsx
│   │   └── rate/[goatId]/page.tsx
│   ├── components/
│   │   ├── ui/                 ← shadcn components
│   │   └── ...                 ← app components (GoatCard, AppBar, StarRating…)
│   └── lib/
│       ├── mock-data.ts        ← goats + helpers
│       └── store.ts            ← client state (Context/zustand)
```
_(create-next-app defaults to a `src/` dir if you accept the prompt — recommended.)_

---

## 9. Setup & Deployment Walkthrough (beginner-friendly)

> Your machine already has **Node v24, npm 11, pnpm, and the GitHub CLI (`gh`)** installed, so we can skip installers. Commands assume you run them from inside `/Users/zac/code/goatscapers`.
>
> **A note on ordering:** Don't connect Vercel to an *empty* repo. Do **Phase 1 (scaffold)** first so there's a real app to deploy, then push to GitHub, then connect Vercel.

### Step A — Scaffold the app (Phase 1)
This creates the Next.js + TypeScript + Tailwind app. Run in the project folder:

```bash
cd /Users/zac/code/goatscapers
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --use-npm
```
- The `.` means "create it *here*" (in the existing folder). It's fine that `PLAN.md`, `.gitignore`, and `assets/` already exist — the tool works around them.
- Answer the interactive prompts (defaults are fine; **Turbopack: yes** is fine; **import alias `@/*`: yes**).

**Verify it works locally:**
```bash
npm run dev
```
Open **http://localhost:3000** in your browser. You should see the Next.js starter page. Press `Ctrl+C` in the terminal to stop.

### Step B — Add shadcn/ui
```bash
npx shadcn@latest init
```
Follow the prompts (pick defaults; base color can be "Stone" to match our warm neutrals). Then add components as needed, e.g.:
```bash
npx shadcn@latest add button card input label
```
> **When actually running these,** fetch the latest official steps (they change between versions) via the shadcn docs / your context7 tool — the flags above are the current shape, not a guarantee.

### Step C — Wire in the brand
- Copy `assets/brand/logo.svg` → `public/logo.svg`.
- Add the color tokens from [§3](#3-brand--design-system) to `tailwind.config.ts` / the shadcn CSS variables in `globals.css`.
- Load Poppins + Inter via `next/font/google` in `app/layout.tsx`.
_(This is build work for a later session — captured in the tracker.)_

### Step D — Push to GitHub (you do this)
You said you'll create the repo yourself. Two options — pick one:

**Option 1 — GitHub website (most visual):**
1. Go to https://github.com/new → name it `goatscapers` → **don't** add a README/gitignore (we already have files) → Create.
2. Back in your terminal, run the commands GitHub shows under **"…or push an existing repository,"** which look like:
   ```bash
   cd /Users/zac/code/goatscapers
   git add .
   git commit -m "Initial GoatScapers prototype scaffold"
   git remote add origin https://github.com/<your-username>/goatscapers.git
   git push -u origin main
   ```

**Option 2 — GitHub CLI (fastest, `gh` is already installed):**
```bash
cd /Users/zac/code/goatscapers
git add .
git commit -m "Initial GoatScapers prototype scaffold"
gh repo create goatscapers --private --source=. --remote=origin --push
```
(Run `gh auth status` first; if not logged in, `gh auth login`.)

### Step E — Connect Vercel & deploy `main` (you do this)
1. Go to https://vercel.com → **Add New… → Project**.
2. **Import** your `goatscapers` GitHub repo (authorize Vercel to access it if prompted).
3. Vercel auto-detects **Next.js** — you don't need to change build settings. Click **Deploy**.
4. After ~1 minute you get a live URL like `https://goatscapers.vercel.app`. **That's your shareable link.**
5. **Production branch = `main`.** From now on: every push to `main` auto-deploys to that URL; every branch/PR gets its own **preview URL** (great for testing a change before it goes live).

➡️ **Record the live URL and repo in [§ Current Status](#-current-status-read-this-first) once created.**

---

## 10. How to Test What You Build

- **On your computer:** `npm run dev` → http://localhost:3000. Use your browser's **device toolbar** (Chrome/Edge: `Cmd+Option+I` → click the phone icon) to preview phone sizes quickly.
- **On your actual phone (two ways):**
  1. **Easiest — use the Vercel URL.** Once deployed, just open `https://goatscapers.vercel.app` on your phone. Works anywhere, on any device. This is what field testers use too.
  2. **Local, same Wi-Fi:** when you run `npm run dev`, Next also prints a `Network: http://192.168.x.x:3000` address. Open that on your phone (same Wi-Fi). macOS may ask you to allow incoming connections the first time.
- **Field-test checklist (per [§2](#2-prototype-goals--non-goals)):** On a real phone, can a first-timer go Home → Create account → Browse → Book → Confirmation → Rate without getting stuck? Note anywhere they hesitate.

---

## 11. Phase Tracker

**Update this at the end of every session.** Status: ⬜ Not started · 🟨 In progress · ✅ Done · ⛔ Blocked.

| Phase | Goal | Status |
|---|---|---|
| **0 — Planning & brand** | Folder, git, logo→SVG, this plan | ✅ (optional first commit deferred to §9 Step D) |
| **1 — Scaffold & foundation** | Next.js 16 + TS + Tailwind v4 scaffolded; brand tokens + fonts wired; logo in `public/` + favicon | ✅ (deploy proven when you push to `main`) |
| **2 — Design system & shell** | App bar, mock data + types, shared components (GoatCard, StarRating, buttons), routing for all 5 screens (placeholders) | 🟨 (design system LOCKED + documented in `design.md`; sticker button/card/chip patterns established; shadcn init, shared-component extraction, and mock data still to do) |
| **3 — Home / Landing** | Build screen 5.1 | ✅ (built in **Sprout**, verified desktop + mobile) |
| **4 — Create account** | Build screen 5.2 | ⬜ |
| **5 — Choose & book a goat** | Build screen 5.3 (list + detail + booking form) | ⬜ |
| **6 — Booking confirmation** | Build screen 5.4 | ⬜ |
| **7 — Rate a goat** | Build screen 5.5 | ⬜ |
| **8 — Polish & field-test prep** | Responsive QA on real devices, empty/loading states, optional "Add to Home Screen" (PWA), final deploy | ⬜ |

### Phase 0 detail
- [x] Create project folder `/Users/zac/code/goatscapers`
- [x] Initialize git repo (branch renamed to `main`)
- [x] Save original logo (`assets/brand/logo-original.png`)
- [x] Trace logo → crisp SVG (`assets/brand/logo.svg`) and visually verify fidelity
- [x] Sample brand green from logo (`#288828`)
- [x] Add `.gitignore`
- [x] Write this plan (`PLAN.md`)
- [ ] _(Optional, on request)_ First git commit — deferred; will happen in the GitHub push step (§9 Step D)

### Session log
- **Session 1 — 2026-07-07:** Brainstormed scope (10 clarifying questions → defaults confirmed). Created folder + git (`main`). Traced provided PNG logo into a 5.9 KB SVG and verified it against the original in a browser. Sampled brand green `#288828`. Wrote `PLAN.md`. Next: scaffold in Phase 1.
- **Session 3 — 2026-07-07:** Visual exploration — built 3 more homepage directions (Sprout/playful, Midnight Pasture/dark, The Almanac/vintage) at `/explore/*` plus a launcher. Zac chose **Sprout**. Promoted it: swapped global fonts to Fredoka + Nunito (`layout.tsx`), reset `globals.css` tokens to the Sprout palette (mint bg, logo green `#288828`, sun-yellow accent, ink outlines), and rebuilt the full homepage (`page.tsx`) in the Sprout language (header, hero, benefits, how-it-works, final CTA, footer). Kept the `/explore/*` alternatives per Zac (Meadow retired from `/`). Wrote **`design.md`** (authoritative design system + brand-consistency best practices). Verified `/` at 1440px + 390px, no console errors. Committed + pushed to `main`.
- **Session 2 — 2026-07-07:** User pushed the repo to `git@github.com:zachalbert/goatscapers.git` (public) and connected Vercel. Scaffolded **Next.js 16 + Tailwind v4** (`create-next-app`, `src/` dir, `@/*` alias); read the version's bundled docs first (Next 16 has breaking changes). Installed `lucide-react`. Set the goat logo as favicon (`src/app/icon.svg`). Finalized type system as **Fraunces + Hanken Grotesk** (see §3). Wired brand tokens in `globals.css` and fonts in `layout.tsx`. Built the **Home screen** (`src/app/page.tsx`): sticky header, hero with layered-hills goat visual, benefits, how-it-works, final CTA, footer — CSS-only motion, mobile-first. Verified locally on desktop + 390px mobile with no console errors. Homepage CTAs link to `/signup` and `/goats` (built in later phases — they 404 until then). **Refined the desktop layout** (widened container to `max-w-7xl`, scaled up the hero headline + visual at `lg`) so it fills a laptop screen rather than reading as a narrow centered column; re-verified at 1440px and 390px.

### Visual direction — LOCKED: **Sprout** (Session 3)
Bold/toy-like: Fredoka + Nunito, logo-green + sun-yellow, ink outlines + sticker shadows. **The full design system is documented in [`design.md`](./design.md) — that is now the authoritative source for anything visual** (this section and §3 below are summaries).

Sprout is now the official homepage at `/` and the app-wide design system (`layout.tsx` fonts + `globals.css` tokens). Routing state:
| Route | Status |
|---|---|
| `/` | **Sprout — official homepage** |
| `/explore/playful` | Sprout copy — kept for now (redundant with `/`) |
| `/explore/dark` | Midnight Pasture — kept as reference alternative |
| `/explore/vintage` | The Almanac — kept as reference alternative |
| `/explore` | Launcher/index (updated: Sprout ★ official + alternatives) |
| ~~Meadow~~ | Retired (was `/`; recoverable from git history) |

Explore routes are **kept for now per Zac** (do not delete). The self-contained explore pages use their own fonts/colors, so the global Sprout tokens don't affect them.

### Implementation notes (for the next session)
- **shadcn/ui not yet initialized.** The homepage uses bespoke Tailwind (landing pages rarely need component primitives, and custom UI reads less generic). Initialize shadcn in **Phase 4 (Create account)** where form primitives (Input, Label, Button) genuinely pay off — align its CSS variables with the brand tokens already in `globals.css`.
- **Header/footer/wordmark are currently inline** in `page.tsx`. Extract to shared components (`src/components/`) in Phase 2 when the second screen needs them.
- **Tailwind v4** = no `tailwind.config.ts`. Brand tokens live in `src/app/globals.css` (`:root` vars + `@theme inline`). Add new tokens there.

---

## 12. Conventions for Future Sessions

- **Read before building:** §1–§8. **Track after building:** §11 (update statuses + append a session-log entry + refresh the top "Current Status" box).
- **Screen detail arrives incrementally:** Zac provides detailed direction per screen in follow-up prompts. When it does, expand the matching [§5](#5-screen-specifications) spec and flip it to `DETAIL LOCKED`. Don't over-build a screen ahead of its detailed direction.
- **Stay faithful to the design system** (§3). Don't introduce colors/fonts/radii outside it without noting the change here.
- **Simplicity first (per repo CLAUDE.md):** mock over real, minimum code that sells the concept, no speculative features. This is a prototype to test an idea, not production.
- **UI copy:** Use GoatScapers' own playful voice (§1). When finalizing on-screen microcopy, also sanity-check the *universal* parts of Zac's LaunchDarkly content guidelines — accessibility, grammar/mechanics, and sentence-case formatting — but keep the brand voice goat-specific.
- **Verify before claiming done:** run `npm run dev` and actually look at the screen (and a phone-width viewport) before marking a phase ✅.
- **Deploys:** `main` = production. Use branches/PRs for previews when trying risky changes.

---

## Appendix — Decisions log (defaults confirmed Session 1)
- Fidelity: **clickable prototype**, realistic mock data. · Persistence: **none required** (browser state, may reset). · Auth: **simulated**, nothing stored.
- Framework: **Next.js App Router**. · Platform: **responsive mobile-first web** (optional PWA polish).
- Accounts: Zac has GitHub + Vercel; **Zac creates the repo and connects Vercel** to deploy `main`.
- Brand: **use provided logo** (traced to SVG); eco-green palette + playful-but-trustworthy voice.
- Screens: 3 requested + 2 glue (Home, Confirmation) = **5 total**.
- Testing: **public link**, iOS + Android browsers, **no in-app feedback capture** (observe/interview).
