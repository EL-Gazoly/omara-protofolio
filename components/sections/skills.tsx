import { skills } from "@/data/portfolio";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "./section-heading";
import { Spotlight } from "@/components/motion/spotlight";

export function Skills() {
  return (
    <section aria-labelledby="skills-title" id="skills" className="scroll-mt-20 bg-beige-gray/40 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="skills-title" eyebrow="Skills" title="The toolkit behind the apps." />
        <Reveal as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <RevealItem
              as="li"
              key={group.category}
              className="group rounded-2xl border border-beige-gray bg-warm-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-charcoal/5"
            >
              <Spotlight className="h-full rounded-2xl p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold">
                  <span
                    className="h-4 w-1 rounded-full bg-burnt-orange transition-all duration-300 group-hover:h-5"
                    aria-hidden="true"
                  />
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li key={s} className="rounded-full border border-beige-gray bg-background px-3 py-1 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
