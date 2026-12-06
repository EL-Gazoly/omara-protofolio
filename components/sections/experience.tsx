"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "./section-heading";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  // The timeline line fills as the reader scrolls through the roles.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section aria-labelledby="experience-title" id="experience" className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="experience-title" eyebrow="Experience" title="Where I've shipped." />
        <div className="relative">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-beige-gray md:left-[calc(25%+7px)]" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top bg-burnt-orange md:left-[calc(25%+7px)]"
          />
          <ol ref={listRef} className="space-y-14">
            {experience.map((role) => (
              <li key={`${role.company}-${role.period}`}>
                <Reveal className="grid gap-3 pl-10 md:grid-cols-[25%_1fr] md:gap-10 md:pl-0">
                  <RevealItem className="md:pt-1 md:text-right md:pr-10">
                    <p className="font-mono text-sm text-stone-gray">{role.period}</p>
                    {role.meta && <p className="text-sm text-stone-gray">{role.meta}</p>}
                  </RevealItem>
                  <RevealItem className="relative md:pl-10">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-10 size-4 rounded-full border-4 border-warm-white bg-burnt-orange ring-2 ring-burnt-orange/30 md:left-[-9px]"
                    />
                    <h3 className="text-xl font-semibold">
                      {role.title}
                      <span className="text-stone-gray"> · </span>
                      {role.companyUrl ? (
                        <a
                          href={role.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline-offset-4 hover:text-burnt-orange hover:underline"
                        >
                          {role.company}
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        <span className={role.bullets.length ? "" : "font-normal text-stone-gray"}>{role.company}</span>
                      )}
                    </h3>
                    {role.bullets.length > 0 && (
                      <ul className="mt-4 space-y-3">
                        {role.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-pretty">
                            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sand" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </RevealItem>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
