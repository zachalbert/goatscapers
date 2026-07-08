import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const OPTIONS = [
  {
    href: "/",
    name: "Sprout",
    tag: "★ Official",
    desc: "Bold and toy-like. Chunky rounded type, ink outlines, sticker shadows, sun-yellow highlights. This is the chosen direction — now live at the homepage.",
    swatch: ["#f1fbe2", "#288828", "#ffc93c"],
  },
  {
    href: "/explore/dark",
    name: "Midnight Pasture",
    tag: "Alternative",
    desc: "Sleek dark eco-tech. Luminous lime on charcoal, minimal and premium.",
    swatch: ["#0b140e", "#a6e863", "#16261b"],
  },
  {
    href: "/explore/vintage",
    name: "The Almanac",
    tag: "Alternative",
    desc: "Vintage seed-catalog. Letterpress serifs, framed layout, ornamental.",
    swatch: ["#f1e7ce", "#2f5d3a", "#b4552d"],
  },
];

export default function ExploreIndex() {
  return (
    <div className="min-h-screen w-full bg-neutral-50 px-6 py-16 text-neutral-900">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-400">
          GoatScapers · Visual exploration
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Homepage directions
        </h1>
        <p className="mt-2 text-neutral-500">
          <strong>Sprout</strong> is the chosen direction and is now live at the
          homepage. The alternatives are kept here for reference. (The earlier
          &ldquo;Meadow&rdquo; comp was retired — it lives in git history if you
          want it back.)
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {OPTIONS.map((o) => (
            <Link
              key={o.href}
              href={o.href}
              className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-neutral-400">
                  {o.tag}
                </span>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h2 className="mt-2 text-xl font-semibold">{o.name}</h2>
              <p className="mt-1 text-sm leading-relaxed text-neutral-500">
                {o.desc}
              </p>
              <div className="mt-4 flex gap-1.5">
                {o.swatch.map((c) => (
                  <span
                    key={c}
                    className="h-6 w-6 rounded-full border border-black/10"
                    style={{ background: c }}
                  />
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
