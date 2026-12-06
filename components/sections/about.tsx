import { MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "./section-heading";
import { ScrubText } from "@/components/motion/scrub-text";

export function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="about-title" eyebrow="About" title="From requirements to the store listing." />
        <Reveal className="grid gap-10 md:grid-cols-[2fr_1fr]">
          <ScrubText
            text={profile.about.join(" ")}
            className="text-2xl leading-snug font-medium tracking-tight text-pretty md:text-4xl md:leading-tight"
          />
          <RevealItem as="div">
            <ul className="space-y-3 border-l-2 border-burnt-orange pl-5 text-stone-gray">
              {profile.facts.map((f, i) => (
                <li key={f} className="flex items-center gap-2">
                  {i === 0 && <MapPin className="size-4 text-burnt-orange" aria-hidden="true" />}
                  {f}
                </li>
              ))}
            </ul>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
