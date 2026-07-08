import Link from "next/link";
import { Fredoka, Nunito } from "next/font/google";
import { Leaf, Sparkles, Clock3, ArrowRight, Star } from "lucide-react";
import { ExploreBar } from "@/components/explore-bar";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

const INK = "#16351C";
const GREEN = "#2E9E2E";
const YELLOW = "#FFC93C";

/* Direction: SPROUT — bold, toy-like, sticker shadows, chunky rounded type. */
export default function PlayfulOption() {
  return (
    <div
      className={`${fredoka.variable} ${nunito.variable} relative min-h-screen w-full overflow-hidden bg-[#F1FBE2] text-[#16351C]`}
      style={{ fontFamily: "var(--font-nunito)" }}
    >
      {/* playful background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#FFC93C]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-[#2E9E2E]/20 blur-3xl" />

      {/* header */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="h-10 w-10" />
          <span
            className="text-2xl font-semibold"
            style={{ fontFamily: "var(--font-fredoka)", color: INK }}
          >
            GoatScapers
          </span>
        </div>
        <Link
          href="/signup"
          className="rounded-full border-2 border-[#16351C] bg-[#FFC93C] px-5 py-2.5 text-sm font-bold text-[#16351C] shadow-[4px_4px_0_0_#16351C] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#16351C]"
        >
          Get started
        </Link>
      </header>

      {/* hero */}
      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-8 md:grid-cols-2 md:gap-12 md:pt-16">
        <div>
          <span
            className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-[#16351C] bg-white px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_#2E9E2E]"
            style={{ fontFamily: "var(--font-fredoka)" }}
          >
            <Leaf className="h-4 w-4" style={{ color: GREEN }} /> Yardwork with
            Horns
          </span>
          <h1
            className="mt-6 text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl"
            style={{ fontFamily: "var(--font-fredoka)" }}
          >
            Rent a goat.
            <br />
            <span className="relative inline-block">
              <span
                className="absolute inset-x-0 bottom-2 -z-0 h-5 -rotate-1"
                style={{ background: YELLOW }}
              />
              <span className="relative z-10" style={{ color: GREEN }}>
                Mow nothing.
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg font-medium leading-relaxed text-[#3d5340]">
            Friendly, hungry goats show up and munch your lawn into shape. Quiet,
            green, and honestly the most fun your yard has ever had.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#16351C] bg-[#2E9E2E] px-7 py-3.5 text-base font-bold text-white shadow-[5px_5px_0_0_#16351C] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_#16351C]"
            >
              Get started
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/goats"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#16351C] bg-white px-7 py-3.5 text-base font-bold text-[#16351C] shadow-[5px_5px_0_0_#FFC93C] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_#FFC93C]"
            >
              Meet the goats 🐐
            </Link>
          </div>
        </div>

        {/* visual */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="animate-float relative aspect-square rounded-[2rem] border-2 border-[#16351C] bg-white shadow-[10px_10px_0_0_#2E9E2E]">
            <div className="flex h-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="A happy goat" className="h-48 w-48" />
            </div>
            <span
              className="absolute -left-4 top-8 flex rotate-[-8deg] items-center gap-1.5 rounded-full border-2 border-[#16351C] bg-[#FFC93C] px-3 py-1.5 text-sm font-bold shadow-[3px_3px_0_0_#16351C]"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              <Star className="h-4 w-4 fill-[#16351C]" /> 4.9
            </span>
            <span
              className="absolute -right-3 bottom-10 rotate-[10deg] rounded-full border-2 border-[#16351C] bg-white px-3 py-1.5 text-sm font-bold shadow-[3px_3px_0_0_#2E9E2E]"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              🌿 eco-friendly
            </span>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-24">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: Leaf, c: "#2E9E2E", t: "Genuinely green", b: "No gas, no fumes. Free fertilizer, delivered." },
            { icon: Clock3, c: "#FFC93C", t: "Effortless", b: "Book in minutes. Goats do the rest." },
            { icon: Sparkles, c: "#2E9E2E", t: "Weirdly delightful", b: "The neighbors will absolutely stare." },
          ].map(({ icon: Icon, c, t, b }) => (
            <div
              key={t}
              className="rounded-[1.75rem] border-2 border-[#16351C] bg-white p-7 shadow-[6px_6px_0_0_#16351C]"
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#16351C]"
                style={{ background: c }}
              >
                <Icon className="h-7 w-7 text-white" />
              </div>
              <h3
                className="mt-5 text-2xl font-semibold"
                style={{ fontFamily: "var(--font-fredoka)" }}
              >
                {t}
              </h3>
              <p className="mt-2 font-medium text-[#3d5340]">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <ExploreBar current="" />
    </div>
  );
}
