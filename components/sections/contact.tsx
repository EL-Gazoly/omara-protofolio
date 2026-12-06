"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { contact } from "@/data/portfolio";
import { Reveal, RevealItem } from "@/components/motion/reveal";

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // The dark panel opens like a curtain as it scrolls in.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const round = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const clipPath = useTransform([inset, round], ([i, r]) => `inset(0 ${i}% 0 ${i}% round ${r}px ${r}px 0 0)`);

  return (
    <motion.section
      ref={ref}
      style={reduce ? undefined : { clipPath }}
      aria-labelledby="contact-title"
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-charcoal px-6 py-24 text-warm-white md:py-32"
    >
      <Reveal className="mx-auto max-w-6xl">
        <RevealItem>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-sand">Contact</p>
        </RevealItem>
        <RevealItem>
          <h2 id="contact-title" className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            {contact.heading}
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="mt-6 max-w-xl text-lg text-sand">{contact.line}</p>
        </RevealItem>
        <RevealItem className="mt-10 flex flex-wrap gap-3">
          <motion.a
            href={`mailto:${contact.email}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-warm-white px-6 font-medium text-charcoal transition-colors hover:bg-sand focus-visible:ring-3 focus-visible:ring-sand/60 focus-visible:outline-none"
          >
            <Mail className="size-4" aria-hidden="true" />
            {contact.email}
          </motion.a>
          <motion.a
            href={contact.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-burnt-orange px-6 font-medium text-warm-white transition-colors hover:bg-burnt-orange/90 focus-visible:ring-3 focus-visible:ring-sand/60 focus-visible:outline-none"
          >
            <Download className="size-4" aria-hidden="true" />
            Download CV
            <span className="sr-only">(opens Google Drive in a new tab)</span>
          </motion.a>
        </RevealItem>
        <RevealItem as="div" className="mt-12 border-t border-warm-white/15 pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {contact.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-lg text-sand transition-colors hover:text-warm-white focus-visible:ring-3 focus-visible:ring-sand/60 focus-visible:outline-none"
                >
                  {l.label}
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </RevealItem>
      </Reveal>
      {/* oversized decorative wordmark, drawn via CSS content so it isn't read or audited as text */}
      <div
        aria-hidden="true"
        data-wordmark={contact.wordmark}
        className="pointer-events-none mt-20 -mb-8 text-center text-[12.5vw] leading-none font-semibold tracking-tighter whitespace-nowrap text-warm-white/[0.06] select-none after:content-[attr(data-wordmark)] md:-mb-14"
      />
    </motion.section>
  );
}
