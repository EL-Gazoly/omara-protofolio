import { Reveal, RevealItem } from "@/components/motion/reveal";

export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <RevealItem>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">{eyebrow}</p>
      </RevealItem>
      <RevealItem>
        <h2 id={id} className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-5xl">
          {title}
        </h2>
      </RevealItem>
    </Reveal>
  );
}
