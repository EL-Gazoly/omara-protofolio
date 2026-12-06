import { skills } from "@/data/portfolio";

const items = skills.flatMap((g) => g.items);

/** Infinite tech ticker. Pure CSS; stops under reduced motion and pauses on hover. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((s) => (
        <li key={s} className="flex items-center gap-10 text-lg font-medium whitespace-nowrap text-warm-white md:text-2xl">
          {s}
          <span className="size-1.5 rounded-full bg-burnt-orange" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Technologies" className="group overflow-hidden border-y border-charcoal bg-charcoal py-5 md:py-7">
      <div className="flex w-max animate-[marquee_60s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
