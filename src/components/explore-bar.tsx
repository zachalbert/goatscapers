import Link from "next/link";

/** Floating switcher shown on every visual-exploration page. */
export function ExploreBar({ current }: { current: string }) {
  const opts = [
    { slug: "", label: "Sprout ★" },
    { slug: "dark", label: "Midnight" },
    { slug: "vintage", label: "Almanac" },
  ];
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-black/10 bg-white/90 px-2 py-1.5 text-xs font-semibold text-neutral-700 shadow-lg backdrop-blur">
      <span className="px-2 text-neutral-400">Compare:</span>
      {opts.map((o) => (
        <Link
          key={o.slug}
          href={o.slug ? `/explore/${o.slug}` : "/"}
          className={`rounded-full px-3 py-1 transition-colors ${
            current === o.slug
              ? "bg-neutral-900 text-white"
              : "hover:bg-neutral-100"
          }`}
        >
          {o.label}
        </Link>
      ))}
    </div>
  );
}
