import Link from "next/link";
import { DM_Serif_Display, Spectral } from "next/font/google";
import { ExploreBar } from "@/components/explore-bar";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dmserif",
});
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-spectral",
});

const INK = "#2A2417";
const GREEN = "#2F5D3A";
const RUST = "#B4552D";

/* Direction: THE ALMANAC — vintage seed-catalog, letterpress serif, framed & ornamental. */
export default function VintageOption() {
  return (
    <div
      className={`${dmSerif.variable} ${spectral.variable} grain relative min-h-screen w-full bg-[#F1E7CE] text-[#2A2417]`}
      style={{ fontFamily: "var(--font-spectral)" }}
    >
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-8">
        {/* masthead */}
        <header className="border-y-2 border-[#2A2417] py-3 text-center">
          <div className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#6b5f45]">
            <span>Est. 2026</span>
            <span className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="" className="h-5 w-5" />
              No. 01
            </span>
            <span>Grazing Co.</span>
          </div>
          <h1
            className="mt-2 text-4xl leading-none tracking-tight sm:text-5xl"
            style={{ fontFamily: "var(--font-dmserif)" }}
          >
            The GoatScapers Almanac
          </h1>
          <p className="mt-1 text-sm italic text-[#6b5f45]">
            Yardwork with Horns — a most agreeable method of lawn husbandry
          </p>
        </header>

        {/* hero */}
        <section className="mt-10 text-center">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]" style={{ color: RUST }}>
            Presenting
          </p>

          {/* engraving badge */}
          <div className="mx-auto mt-5 flex h-44 w-44 items-center justify-center rounded-full border-2 border-[#2A2417] bg-[#FBF5E6] shadow-[0_2px_0_0_#2A2417]">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#2A2417]/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="An engraving of a goat" className="h-24 w-24" />
            </div>
          </div>

          <h2
            className="mx-auto mt-7 max-w-xl text-5xl leading-[1.05] sm:text-6xl"
            style={{ fontFamily: "var(--font-dmserif)" }}
          >
            Let a goat mow your lawn.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-[#4a4231]">
            Summon a crew of well-mannered, remarkably hungry goats to graze
            your grounds. Quieter than any machine, kinder to the earth, and
            considerably more charming besides.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-sm px-8 py-3.5 text-base font-semibold uppercase tracking-wide text-[#F1E7CE] transition-opacity hover:opacity-90"
              style={{ background: GREEN, fontFamily: "var(--font-spectral)" }}
            >
              Get started
            </Link>
            <Link
              href="/goats"
              className="rounded-sm border-2 border-[#2A2417] px-8 py-3 text-base font-semibold uppercase tracking-wide transition-colors hover:bg-[#2A2417] hover:text-[#F1E7CE]"
            >
              Meet the goats
            </Link>
          </div>

          {/* ornamental divider */}
          <div className="mx-auto mt-12 flex items-center justify-center gap-4 text-[#6b5f45]">
            <span className="h-px w-16 bg-[#2A2417]/40" />
            <span style={{ color: RUST }}>❧</span>
            <span className="h-px w-16 bg-[#2A2417]/40" />
          </div>
        </section>

        {/* features — catalog entries */}
        <section className="mt-10 border-t-2 border-[#2A2417]">
          {[
            { n: "I.", t: "Genuinely green", b: "No gas, no fumes, no clamor. Your clippings return to the soil as fine, free fertilizer." },
            { n: "II.", t: "Effortless engagement", b: "A booking is arranged in but a few minutes. The herd attends to the remainder." },
            { n: "III.", t: "Uncommonly delightful", b: "Neighbours shall inquire. Children shall bestow names. The lawn shall be thankful." },
          ].map(({ n, t, b }) => (
            <div
              key={n}
              className="flex gap-5 border-b border-[#2A2417]/30 py-6"
            >
              <span
                className="shrink-0 text-3xl"
                style={{ fontFamily: "var(--font-dmserif)", color: RUST }}
              >
                {n}
              </span>
              <div>
                <h3
                  className="text-2xl"
                  style={{ fontFamily: "var(--font-dmserif)" }}
                >
                  {t}
                </h3>
                <p className="mt-1 leading-relaxed text-[#4a4231]">{b}</p>
              </div>
            </div>
          ))}
        </section>

        <p className="mt-8 text-center text-sm italic text-[#6b5f45]">
          GoatScapers &middot; Purveyors of fine lawn husbandry &middot; A
          prototype, lovingly grazing in beta
        </p>
      </div>

      <ExploreBar current="vintage" />
    </div>
  );
}
