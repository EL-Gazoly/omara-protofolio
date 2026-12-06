import { ArrowUpRight, GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "./section-heading";

export function Education() {
  const { degree, training, courses, languages } = education;
  return (
    <section aria-labelledby="education-title" id="education" className="scroll-mt-20 bg-beige-gray/40 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="education-title" eyebrow="Education & training" title="How I learned the craft." />
        <Reveal className="grid gap-6 lg:grid-cols-3">
          <RevealItem className="rounded-2xl bg-charcoal p-8 text-warm-white lg:col-span-1">
            <GraduationCap className="size-8 text-sand" aria-hidden="true" />
            <h3 className="mt-6 text-xl font-semibold">{degree.title}</h3>
            <p className="mt-1 text-sand">{degree.school}</p>
            <p className="mt-4 font-mono text-sm text-sand">{degree.period}</p>
            <p className="mt-1 text-sm text-beige-gray">{degree.detail}</p>
          </RevealItem>

          <RevealItem className="rounded-2xl border border-beige-gray bg-warm-white p-8">
            <h3 className="text-lg font-semibold">Training</h3>
            <ul className="mt-5 space-y-5">
              {training.map((t) => (
                <li key={t.title}>
                  <p className="font-medium">{t.title}</p>
                  <p className="text-sm text-stone-gray">
                    <a
                      href={t.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 underline-offset-4 hover:text-burnt-orange hover:underline"
                    >
                      {t.org}
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>{" "}
                    · {t.period}
                  </p>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-lg font-semibold">Languages</h3>
            <ul className="mt-3 space-y-1 text-sm text-stone-gray">
              {languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem className="rounded-2xl border border-beige-gray bg-warm-white p-8">
            <h3 className="text-lg font-semibold">Courses (Udemy)</h3>
            <ul className="mt-5 space-y-3">
              {courses.map((c) => (
                <li key={c.title} className="flex justify-between gap-4 text-sm">
                  <span>{c.title}</span>
                  <span className="shrink-0 font-mono text-stone-gray">{c.date}</span>
                </li>
              ))}
            </ul>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
