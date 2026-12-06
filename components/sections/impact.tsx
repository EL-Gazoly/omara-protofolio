import { impact } from "@/data/portfolio";
import { CountUp } from "@/components/motion/count-up";
import { Reveal, RevealItem } from "@/components/motion/reveal";

export function Impact() {
  return (
    <section aria-labelledby="impact-title" id="impact" className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <RevealItem>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">Impact</p>
            <h2 id="impact-title" className="max-w-xl text-3xl font-semibold tracking-tight text-balance md:text-5xl">
              Performance work, measured.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="max-w-sm text-stone-gray">
              Numbers from production projects — each tagged with where it was measured.
            </p>
          </RevealItem>
        </Reveal>
        <Reveal as="ul" className="grid gap-px overflow-hidden rounded-3xl border border-beige-gray bg-beige-gray sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((m) => (
            <RevealItem as="li" key={m.label} className="group flex flex-col bg-warm-white p-8 transition-colors duration-300 hover:bg-charcoal">
              <CountUp
                value={m.value}
                decimals={m.decimals}
                suffix={m.suffix}
                className="text-5xl font-semibold tracking-tight text-burnt-orange tabular-nums md:text-6xl"
              />
              <p className="mt-4 text-pretty transition-colors duration-300 group-hover:text-warm-white">{m.label}</p>
              <p className="mt-auto pt-6 font-mono text-xs text-stone-gray transition-colors duration-300 group-hover:text-sand">
                {m.source}
              </p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
