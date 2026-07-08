import Link from "next/link";
import {
  Leaf,
  Sparkles,
  Clock3,
  Star,
  ArrowRight,
  Wind,
  Recycle,
} from "lucide-react";

/* GoatScapers homepage — "Sprout" (official direction).
   Bold, toy-like: chunky Fredoka display, ink outlines, sticker shadows,
   sun-yellow highlights. Design language documented in /design.md. */
export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-background text-foreground">
      {/* playful ambient blobs */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-72 h-[28rem] w-[28rem] rounded-full bg-brand/15 blur-3xl" />

      <SiteHeader />
      <main className="relative z-10 flex-1">
        <Hero />
        <Benefits />
        <HowItWorks />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ───────────────────────── Header ───────────────────────── */
function SiteHeader() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
      <Wordmark />
      <nav className="hidden items-center gap-8 text-sm font-bold text-foreground/70 md:flex">
        <a href="#why" className="transition-colors hover:text-brand-dark">
          Why goats
        </a>
        <a href="#how" className="transition-colors hover:text-brand-dark">
          How it works
        </a>
        <Link href="/goats" className="transition-colors hover:text-brand-dark">
          Meet the goats
        </Link>
      </nav>
      <div className="flex items-center gap-2">
        <Link
          href="/signup"
          className="hidden px-4 py-2 text-sm font-bold text-foreground/70 transition-colors hover:text-brand-dark sm:block"
        >
          Sign in
        </Link>
        <Link
          href="/signup"
          className="rounded-full border-2 border-border bg-accent px-5 py-2.5 text-sm font-bold text-foreground shadow-[4px_4px_0_0_var(--foreground)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_var(--foreground)]"
        >
          Get started
        </Link>
      </div>
    </header>
  );
}

function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" className="h-10 w-10" />
      <span className="font-display text-2xl font-semibold tracking-tight">
        Goat<span className="text-brand">Scapers</span>
      </span>
    </Link>
  );
}

/* ───────────────────────── Hero ─────────────────────────── */
function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-20 pt-8 md:grid-cols-2 md:gap-12 md:pt-16">
      <div>
        <span
          className="animate-fade-up inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-border bg-surface px-4 py-2 font-display text-sm font-semibold shadow-[3px_3px_0_0_var(--brand)]"
          style={{ animationDelay: "0ms" }}
        >
          <Leaf className="h-4 w-4 text-brand" /> Yardwork with Horns
        </span>

        <h1
          className="animate-fade-up mt-6 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl"
          style={{ animationDelay: "80ms" }}
        >
          Rent a goat.
          <br />
          <span className="relative inline-block">
            <span className="absolute inset-x-0 bottom-2 -z-0 h-5 -rotate-1 bg-accent" />
            <span className="relative z-10 text-brand">Mow nothing.</span>
          </span>
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-md text-lg font-medium leading-relaxed text-muted"
          style={{ animationDelay: "160ms" }}
        >
          Friendly, hungry goats show up and munch your lawn into shape. Quiet,
          green, and honestly the most fun your yard has ever had.
        </p>

        <div
          className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "240ms" }}
        >
          <Link
            href="/signup"
            className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-brand px-7 py-3.5 text-base font-bold text-white shadow-[5px_5px_0_0_var(--foreground)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--foreground)]"
          >
            Get started
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/goats"
            className="inline-flex items-center justify-center rounded-full border-2 border-border bg-surface px-7 py-3.5 text-base font-bold text-foreground shadow-[5px_5px_0_0_var(--accent)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--accent)]"
          >
            Meet the goats 🐐
          </Link>
        </div>

        <ul
          className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-muted"
          style={{ animationDelay: "320ms" }}
        >
          <li className="inline-flex items-center gap-1.5">
            <Wind className="h-4 w-4 text-brand" /> Zero emissions
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-brand" /> Whisper quiet
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Recycle className="h-4 w-4 text-brand" /> Free fertilizer
          </li>
        </ul>
      </div>

      <HeroVisual />
    </section>
  );
}

function HeroVisual() {
  return (
    <div
      className="animate-fade-up relative mx-auto w-full max-w-sm"
      style={{ animationDelay: "200ms" }}
    >
      <div className="animate-float relative aspect-square rounded-[2rem] border-2 border-border bg-surface shadow-[10px_10px_0_0_var(--brand)]">
        <div className="flex h-full items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="A happy goat, ready to graze" className="h-48 w-48" />
        </div>
        <span className="absolute -left-4 top-8 flex rotate-[-8deg] items-center gap-1.5 rounded-full border-2 border-border bg-accent px-3 py-1.5 font-display text-sm font-semibold shadow-[3px_3px_0_0_var(--foreground)]">
          <Star className="h-4 w-4 fill-foreground" /> 4.9
        </span>
        <span className="absolute -right-3 bottom-10 rotate-[10deg] rounded-full border-2 border-border bg-surface px-3 py-1.5 font-display text-sm font-semibold shadow-[3px_3px_0_0_var(--brand)]">
          🌿 eco-friendly
        </span>
      </div>
    </div>
  );
}

/* ──────────────────────── Benefits ──────────────────────── */
const BENEFITS = [
  { icon: Leaf, bg: "var(--brand)", t: "Genuinely green", b: "No gas, no fumes, no engine roar. Free fertilizer, delivered." },
  { icon: Clock3, bg: "var(--accent)", t: "Effortless", b: "Book in a couple of minutes. The goats handle the rest." },
  { icon: Sparkles, bg: "var(--brand)", t: "Weirdly delightful", b: "The neighbors will stare. Your kids will name them." },
];

function Benefits() {
  return (
    <section id="why" className="mx-auto w-full max-w-6xl px-5 pb-20">
      <h2 className="max-w-xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        A better way to cut the grass.
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {BENEFITS.map(({ icon: Icon, bg, t, b }) => (
          <div
            key={t}
            className="rounded-[1.75rem] border-2 border-border bg-surface p-7 shadow-[6px_6px_0_0_var(--foreground)]"
          >
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-border"
              style={{ background: bg }}
            >
              <Icon className="h-7 w-7 text-white" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold">{t}</h3>
            <p className="mt-2 font-medium text-muted">{b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────── How it works ───────────────────── */
const STEPS = [
  { n: "1", t: "Pick your goat", b: "Browse the herd and find the right muncher for your yard." },
  { n: "2", t: "Choose a date", b: "Tell us your address and when you'd like your grazing crew." },
  { n: "3", t: "Kick back", b: "They arrive, they graze, your lawn gets shorter. That's it." },
];

function HowItWorks() {
  return (
    <section id="how" className="mx-auto w-full max-w-6xl px-5 pb-20">
      <span className="inline-flex -rotate-1 items-center rounded-full border-2 border-border bg-accent px-4 py-1.5 font-display text-sm font-semibold shadow-[3px_3px_0_0_var(--foreground)]">
        How it works
      </span>
      <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Three steps to a shorter lawn.
      </h2>
      <ol className="mt-10 grid gap-6 sm:grid-cols-3">
        {STEPS.map(({ n, t, b }) => (
          <li
            key={n}
            className="rounded-[1.75rem] border-2 border-border bg-surface p-7 shadow-[6px_6px_0_0_var(--foreground)]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-border bg-brand-light font-display text-xl font-semibold text-brand-dark">
              {n}
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold">{t}</h3>
            <p className="mt-2 font-medium text-muted">{b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ─────────────────────── Final CTA ──────────────────────── */
function FinalCta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-24">
      <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-border bg-brand px-8 py-14 text-center shadow-[10px_10px_0_0_var(--foreground)] md:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
          Ready to give your mower the day off?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg font-medium text-white/90">
          Your first grazing crew is just a few taps away.
        </p>
        <Link
          href="/signup"
          className="group mt-8 inline-flex items-center justify-center gap-2 rounded-full border-2 border-border bg-accent px-8 py-4 text-base font-bold text-foreground shadow-[5px_5px_0_0_var(--foreground)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--foreground)]"
        >
          Get started
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
function SiteFooter() {
  return (
    <footer className="relative z-10 border-t-2 border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm font-medium text-muted sm:flex-row">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="h-7 w-7" />
          <span className="font-display font-semibold text-foreground">
            GoatScapers
          </span>
          <span>· Yardwork with Horns</span>
        </div>
        <p>A prototype, lovingly grazing in beta. 🐐</p>
      </div>
    </footer>
  );
}
