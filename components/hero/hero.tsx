"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { contact, profile } from "@/data/portfolio";
import { HeroVisual } from "./hero-visual";
import { CountUp } from "@/components/motion/count-up";
import { Magnetic } from "@/components/motion/magnetic";

/** Splits the headline into words, flagging the ones inside `headlineEmphasis`. */
function headlineWords() {
  const { headline, headlineEmphasis } = profile;
  const at = headline.indexOf(headlineEmphasis);
  const parts =
    at === -1
      ? [{ text: headline, em: false }]
      : [
          { text: headline.slice(0, at), em: false },
          { text: headlineEmphasis, em: true },
          { text: headline.slice(at + headlineEmphasis.length), em: false },
        ];
  return parts.flatMap((p) =>
    p.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, em: p.em })),
  );
}

const words = headlineWords();

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Parallax only in the two-column layout; stacked on mobile, the layers would collide.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const still = reduce || !wide;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  // Text and 3D move at different speeds for depth; both stay put with reduced motion.
  const textY = useTransform(progress, [0, 1], [0, still ? 0 : 140]);
  const visualY = useTransform(progress, [0, 1], [0, still ? 0 : -80]);
  const fade = useTransform(progress, [0, 0.8], [1, still ? 1 : 0]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden border-b border-beige-gray">
      {/* dotted backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(var(--sand)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-6 px-6 py-12 md:grid-cols-[1.1fr_1fr] md:py-20">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-beige-gray bg-warm-white px-3 py-1 text-sm text-stone-gray"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-burnt-orange opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-burnt-orange" />
            </span>
            {profile.name} · {profile.role}
          </motion.p>
          <h1
            id="hero-title"
            className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            <span className="sr-only">{profile.headline}</span>
            <span aria-hidden="true">
              {words.map(({ w, em }, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className={em ? "inline-block text-burnt-orange" : "inline-block"}
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.05 + i * 0.035, ease }}
                  >
                    {w}
                  </motion.span>
                  {i < words.length - 1 && "\u00a0"}
                </span>
              ))}
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease }}
            className="mt-6 max-w-xl text-lg text-stone-gray"
          >
            {profile.positioning}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic>
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}
              >
                View projects <ArrowDownRight aria-hidden="true" />
              </motion.a>
            </Magnetic>
            <Magnetic>
              <motion.a
                href={contact.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}
              >
                <Download aria-hidden="true" /> Download CV
                <span className="sr-only">(opens Google Drive in a new tab)</span>
              </motion.a>
            </Magnetic>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-beige-gray pt-6"
          >
            {profile.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-stone-gray">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">
                  <CountUp value={parseFloat(s.value)} suffix={s.value.replace(/[\d.]/g, "")} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div style={{ y: visualY }} className="relative h-[380px] sm:h-[460px] md:h-[600px]">
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
