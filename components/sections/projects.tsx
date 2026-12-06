"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, CodeXml } from "lucide-react";

import { earlierProjects, projects, type Project } from "@/data/portfolio";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { onSpotlightMove, spotlightClass } from "@/components/motion/spotlight";
import { SectionHeading } from "./section-heading";

function ExternalLinkPill({ href, label, dark = false }: { href: string; label: string; dark?: boolean }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        dark
          ? "border-charcoal bg-charcoal text-warm-white hover:bg-burnt-orange hover:border-burnt-orange"
          : "border-beige-gray hover:border-burnt-orange hover:text-burnt-orange",
      )}
    >
      {label}
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </motion.a>
  );
}

// Cards stack (sticky) only where a whole card fits on screen; otherwise its bottom would be hidden.
const STACK_QUERY = "(min-width: 1024px) and (min-height: 800px)";

function useStackable() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(STACK_QUERY);
    const update = () => setOk(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return ok;
}

function FeaturedCard({
  project,
  index,
  total,
  stackProgress,
  stack,
}: {
  project: Project;
  index: number;
  total: number;
  stackProgress: MotionValue<number>;
  stack: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Earlier cards shrink slightly as later ones slide over them.
  const shrink = stack && !reduce ? (total - 1 - index) * 0.04 : 0;
  const scale = useTransform(stackProgress, [index / total, 1], [1, 1 - shrink]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]), {
    stiffness: 100,
    damping: 25,
  });
  const flip = index % 2 === 1;

  return (
    <div className={cn(stack && "sticky")} style={stack ? { top: `calc(5.5rem + ${index * 28}px)` } : undefined}>
      <motion.article
        ref={ref}
        onPointerMove={onSpotlightMove}
        aria-labelledby={`${project.slug}-title`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ scale }}
        className={cn(
          spotlightClass,
          "group grid origin-top overflow-hidden rounded-3xl border border-beige-gray bg-card shadow-[0_-12px_40px_-20px] shadow-charcoal/20 md:grid-cols-2",
        )}
      >
        <div className={cn("relative aspect-[4/3] overflow-hidden bg-beige-gray/50", flip && "md:order-2")}>
          <motion.div style={{ y }} className="absolute -inset-y-10 inset-x-0">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">{project.tagline}</p>
          <h3 id={`${project.slug}-title`} className="mt-2 text-3xl font-semibold tracking-tight">
            {project.name}
          </h3>
          <p className="mt-4 text-pretty text-stone-gray">{project.summary}</p>

          {project.highlights && (
            <ul className="mt-4 space-y-1.5 text-sm">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-burnt-orange" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.map((s) => (
              <li key={s} className="rounded-md bg-beige-gray px-2 py-0.5 font-mono text-xs">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
            {project.metric && (
              <p className="flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-burnt-orange">{project.metric.value}</span>
                <span className="max-w-[12rem] text-sm text-stone-gray">{project.metric.label}</span>
              </p>
            )}
            {project.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.links.map((l, i) => (
                  <ExternalLinkPill key={l.href} href={l.href} label={l.label} dark={i === 0} />
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const stackRef = useRef<HTMLDivElement>(null);
  const stack = useStackable();
  const { scrollYProgress } = useScroll({
    target: stackRef as RefObject<HTMLElement>,
    offset: ["start start", "end end"],
  });

  return (
    <section aria-labelledby="projects-title" id="projects" className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="projects-title" eyebrow="Projects" title="Case studies from production apps." />
        <div ref={stackRef} className={cn("space-y-8 md:space-y-12", stack && "space-y-[30vh] md:space-y-[30vh]")}>
          {projects.map((p, i) => (
            <FeaturedCard
              key={p.slug}
              project={p}
              index={i}
              total={projects.length}
              stackProgress={scrollYProgress}
              stack={stack}
            />
          ))}
        </div>

        <h3 className="mt-24 mb-8 text-2xl font-semibold tracking-tight">Earlier projects</h3>
        <Reveal as="ul" className="grid gap-6 md:grid-cols-3">
          {earlierProjects.map((p) => (
            <RevealItem
              as="li"
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-beige-gray bg-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-stone-gray">{p.context}</p>
                <h4 className="mt-1 text-lg font-semibold">{p.name}</h4>
                <p className="mt-2 text-sm text-pretty text-stone-gray">{p.summary}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="font-mono text-xs">{p.stack.join(" · ")}</span>
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full text-sm font-medium hover:text-burnt-orange focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <CodeXml className="size-4" aria-hidden="true" />
                    Code
                    <span className="sr-only">for {p.name} on GitHub (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
