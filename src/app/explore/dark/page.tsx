import Link from "next/link";
import { Sora, Manrope } from "next/font/google";
import { Leaf, Sparkles, Clock3, ArrowRight, Star } from "lucide-react";
import { ExploreBar } from "@/components/explore-bar";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const LIME = "#A6E863";

/* Direction: MIDNIGHT PASTURE — sleek dark eco-tech, luminous lime, premium/minimal. */
export default function DarkOption() {
  return (
    <div
      className={`${sora.variable} ${manrope.variable} relative min-h-screen w-full overflow-hidden bg-[#0B140E] text-[#E8F1E6]`}
      style={{ fontFamily: "var(--font-manrope)" }}
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#A6E863]/12 blur-[120px]" />

      {/* header */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="h-7 w-7" />
          </span>
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            GoatScapers
          </span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-[#8FA893] md:flex">
          <span>Why goats</span>
          <span>How it works</span>
          <span>Pricing</span>
        </nav>
        <Link
          href="/signup"
          className="rounded-full bg-[#A6E863] px-5 py-2.5 text-sm font-semibold text-[#0B140E] transition-colors hover:bg-[#b8f07d]"
        >
          Get started
        </Link>
      </header>

      {/* hero */}
      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-12 md:grid-cols-2 md:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-[#A6E863]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A6E863]" /> Yardwork
            with Horns
          </span>
          <h1
            className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            The greenest
            <br />
            way to <span style={{ color: LIME }}>mow.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#9FB6A3]">
            Summon a herd of hungry goats to your lawn. Zero emissions, zero
            noise, zero effort — just precision grazing, on demand.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#A6E863] px-7 py-3.5 text-base font-semibold text-[#0B140E] transition-all hover:bg-[#b8f07d]"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/goats"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-3.5 text-base font-semibold text-[#E8F1E6] transition-colors hover:bg-white/5"
            >
              Meet the goats
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-[#8FA893]">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-[#A6E863] text-[#A6E863]" /> 4.9
              rating
            </span>
            <span>2,000+ lawns grazed</span>
          </div>
        </div>

        {/* visual */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="animate-float relative aspect-square overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-[#16261B] to-[#0E1B13] shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-56 w-56 items-center justify-center rounded-full bg-white shadow-[0_0_80px_-10px_#A6E863]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.svg" alt="A goat, ready to graze" className="h-40 w-40" />
              </span>
            </div>
            <div className="absolute inset-x-8 bottom-8 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#8FA893]">Next available</span>
                <span className="font-semibold text-[#A6E863]">Tomorrow, 9am</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-28">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {[
            { icon: Leaf, t: "Carbon-free", b: "No engines, no fuel. Nature's own lawnmower." },
            { icon: Clock3, t: "On demand", b: "Book in minutes and pick your grazing window." },
            { icon: Sparkles, t: "Delightful", b: "A lawn service your whole street will talk about." },
          ].map(({ icon: Icon, t, b }) => (
            <div key={t} className="bg-[#0E1B13] p-8">
              <Icon className="h-6 w-6" style={{ color: LIME }} />
              <h3
                className="mt-5 text-xl font-semibold"
                style={{ fontFamily: "var(--font-sora)" }}
              >
                {t}
              </h3>
              <p className="mt-2 leading-relaxed text-[#9FB6A3]">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <ExploreBar current="dark" />
    </div>
  );
}
