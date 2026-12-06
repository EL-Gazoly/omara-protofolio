"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BatteryFull,
  Briefcase,
  Car,
  ChevronLeft,
  CodeXml,
  Download,
  GraduationCap,
  HeartPulse,
  LockKeyhole,
  Mail,
  Scissors,
  ShoppingBag,
  Signal,
  Wifi,
  type LucideIcon,
} from "lucide-react";

import { contact, earlierProjects, profile, projects, type Link } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

type App = {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  stack: string[];
  links: Link[];
  highlights?: string[];
  metric?: { value: string; label: string };
  icon: LucideIcon;
  tile: string; // icon tile colours
  head: string; // app header colours (AA contrast for small text)
};

// Generic icons per project (no real brand assets).
const DARK = "bg-charcoal text-warm-white";
const look: Record<string, { icon: LucideIcon; tile: string; head: string }> = {
  yazdan: { icon: LockKeyhole, tile: "bg-charcoal text-burnt-orange", head: DARK },
  san: { icon: Car, tile: "bg-burnt-orange text-warm-white", head: "bg-burnt-orange text-warm-white" },
  smat: { icon: ShoppingBag, tile: "bg-sand text-charcoal", head: "bg-sand text-charcoal" },
  salonat: { icon: Scissors, tile: "bg-warm-white text-burnt-orange", head: "bg-beige-gray text-charcoal" },
  "Leukemia Detection": { icon: HeartPulse, tile: "bg-charcoal text-sand", head: DARK },
  JobSoque: { icon: Briefcase, tile: "bg-beige-gray text-charcoal", head: "bg-beige-gray text-charcoal" },
  "ODC E-learning": {
    icon: GraduationCap,
    tile: "bg-stone-gray text-warm-white",
    head: "bg-stone-gray text-warm-white",
  },
};

const apps: App[] = [
  ...projects.map((p) => ({
    id: p.slug,
    name: p.name,
    tagline: p.tagline,
    summary: p.summary,
    stack: p.stack,
    links: p.links,
    highlights: p.highlights,
    metric: p.metric,
    ...look[p.slug],
  })),
  ...earlierProjects.map((p) => ({
    id: p.name.toLowerCase().replace(/\s+/g, "-"),
    name: p.name,
    tagline: p.context,
    summary: p.summary,
    stack: p.stack,
    links: [p.link],
    ...look[p.name],
  })),
];

const radius = { closed: 18, open: 34 };

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={cn(
        "relative z-20 flex h-11 shrink-0 items-center justify-between px-6 text-xs font-semibold",
        dark ? "text-warm-white" : "text-charcoal",
      )}
      aria-hidden="true"
    >
      <span>9:41</span>
      <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-charcoal" />
      <span className="flex items-center gap-1">
        <Signal className="size-3.5" />
        <Wifi className="size-3.5" />
        <BatteryFull className="size-4" />
      </span>
    </div>
  );
}

export function Playground() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = apps.find((a) => a.id === openId) ?? null;
  const iconRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef<string | null>(null);

  // Focus moves into the app when it opens, and back to its icon when it closes.
  useEffect(() => {
    if (openId) {
      lastOpened.current = openId;
      closeRef.current?.focus({ preventScroll: true });
    } else if (lastOpened.current) {
      iconRefs.current[lastOpened.current]?.focus({ preventScroll: true });
    }
  }, [openId]);

  return (
    <section
      aria-labelledby="playground-title"
      id="playground"
      className="scroll-mt-20 overflow-hidden px-6 py-24 md:py-32"
      onKeyDown={(e) => e.key === "Escape" && setOpenId(null)}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_auto] md:gap-20">
        <div>
          <SectionHeading
            id="playground-title"
            eyebrow="Playground"
            title="Explore my work the way you'd use an app."
          />
          <p className="-mt-4 max-w-md text-lg text-stone-gray">
            Every icon on this phone is a real project. Tap one to open its case study, then swipe home with the bar at
            the bottom — or press Esc.
          </p>
          <div className="mt-8 hidden max-w-md md:block" aria-live="polite">
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key={open.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-2xl border border-beige-gray p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-burnt-orange">Now open</p>
                  <p className="mt-2 text-2xl font-semibold">{open.name}</p>
                  <p className="text-stone-gray">{open.tagline}</p>
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-sm text-stone-gray"
                >
                  {apps.length} apps installed · built with Flutter
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* phone */}
        <div className="mx-auto w-[300px] shrink-0 rounded-[3rem] bg-charcoal p-3 shadow-2xl shadow-charcoal/25 sm:w-[320px]">
          <div className="relative flex h-[620px] flex-col overflow-hidden rounded-[2.4rem] bg-warm-white sm:h-[660px]">
            {/* wallpaper */}
            <div
              aria-hidden="true"
              className="absolute inset-0 [background:radial-gradient(circle_at_20%_10%,var(--sand),transparent_45%),radial-gradient(circle_at_90%_80%,color-mix(in_oklch,var(--burnt-orange)_35%,transparent),transparent_40%),var(--warm-white)]"
            />
            <StatusBar />

            {/* home screen */}
            <div className="relative z-10 flex flex-1 flex-col px-5 pb-6" inert={open ? true : undefined}>
              <div className="mt-3 rounded-3xl bg-warm-white/70 p-4 backdrop-blur">
                <p className="text-xs text-stone-gray">{profile.role}</p>
                <p className="text-lg font-semibold">{profile.name}</p>
                <p className="mt-1 text-xs text-stone-gray">{profile.location}</p>
              </div>

              <ul className="mt-6 grid grid-cols-4 gap-x-3 gap-y-5">
                {apps.map((app) => {
                  const Icon = app.icon;
                  return (
                    <li key={app.id} className="flex flex-col items-center">
                      <motion.button
                        ref={(el) => {
                          iconRefs.current[app.id] = el;
                        }}
                        type="button"
                        onClick={() => setOpenId(app.id)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label={`Open ${app.name}`}
                        className="rounded-[18px] focus-visible:ring-3 focus-visible:ring-burnt-orange focus-visible:outline-none"
                      >
                        {/* While its app is open the tile morphs into the screen, so the grid shows an empty slot. */}
                        {openId === app.id ? (
                          <span className="block size-14 rounded-[18px] bg-charcoal/5" />
                        ) : (
                          <motion.span
                            layoutId={`tile-${app.id}`}
                            style={{ borderRadius: radius.closed }}
                            className={cn(
                              "flex size-14 items-center justify-center shadow-md shadow-charcoal/10",
                              app.tile,
                            )}
                          >
                            <Icon className="size-6" aria-hidden="true" />
                          </motion.span>
                        )}
                      </motion.button>
                      <span className="mt-1.5 max-w-full truncate text-[11px] font-medium" aria-hidden="true">
                        {app.name.split(" ")[0]}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* dock */}
              <div className="mt-auto flex justify-around rounded-[28px] bg-warm-white/70 p-3 backdrop-blur">
                {[
                  { href: `mailto:${contact.email}`, label: "Email", icon: Mail, ext: false },
                  { href: contact.cvUrl, label: "Download CV", icon: Download, ext: true },
                  {
                    href: contact.links.find((l) => l.label === "GitHub")?.href ?? "#",
                    label: "GitHub",
                    icon: CodeXml,
                    ext: true,
                  },
                ].map(({ href, label, icon: Icon, ext }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileTap={{ scale: 0.9 }}
                    {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex size-12 items-center justify-center rounded-2xl bg-charcoal text-warm-white focus-visible:ring-3 focus-visible:ring-burnt-orange focus-visible:outline-none"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="sr-only">
                      {label}
                      {ext ? " (opens in a new tab)" : ""}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* open app */}
            <AnimatePresence>
              {open && (
                <motion.div
                  key={open.id}
                  layoutId={`tile-${open.id}`}
                  style={{ borderRadius: radius.open }}
                  role="dialog"
                  aria-modal="false"
                  aria-label={`${open.name} case study`}
                  className="absolute inset-0 z-30 flex flex-col overflow-hidden bg-warm-white"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { delay: 0.15 } }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    className="flex min-h-0 flex-1 flex-col"
                  >
                    <div className={cn("shrink-0 pb-6", open.head)}>
                      <StatusBar dark={open.head.includes("text-warm-white")} />
                      <div className="px-5">
                        <button
                          ref={closeRef}
                          type="button"
                          onClick={() => setOpenId(null)}
                          className="-ml-1 flex items-center gap-0.5 rounded-full text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-burnt-orange focus-visible:outline-none"
                        >
                          <ChevronLeft className="size-4" aria-hidden="true" /> Home
                        </button>
                        <div className="mt-4 flex items-center gap-3">
                          <open.icon className="size-8" aria-hidden="true" />
                          <div>
                            <p className="text-2xl font-semibold">{open.name}</p>
                            <p className="text-sm">{open.tagline}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-10 text-charcoal">
                      {open.metric && (
                        <p className="mb-4 flex items-baseline gap-2 rounded-2xl bg-beige-gray p-4">
                          <span className="text-3xl font-semibold text-burnt-orange">{open.metric.value}</span>
                          <span className="text-xs text-stone-gray">{open.metric.label}</span>
                        </p>
                      )}
                      <p className="text-sm leading-relaxed">{open.summary}</p>
                      {open.highlights && (
                        <ul className="mt-4 space-y-2 text-sm">
                          {open.highlights.map((h) => (
                            <li key={h} className="flex gap-2">
                              <span
                                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-burnt-orange"
                                aria-hidden="true"
                              />
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                        {open.stack.map((s) => (
                          <li key={s} className="rounded-md bg-beige-gray px-2 py-0.5 font-mono text-[11px]">
                            {s}
                          </li>
                        ))}
                      </ul>
                      {open.links.length > 0 && (
                        <div className="mt-6 flex flex-col gap-2">
                          {open.links.map((l, i) => (
                            <a
                              key={l.href}
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(
                                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium focus-visible:ring-3 focus-visible:ring-burnt-orange focus-visible:outline-none",
                                i === 0 ? "bg-charcoal text-warm-white" : "bg-beige-gray hover:bg-sand",
                              )}
                            >
                              {l.label}
                              <ArrowUpRight className="size-4" aria-hidden="true" />
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* home indicator */}
                  <button
                    type="button"
                    onClick={() => setOpenId(null)}
                    aria-label="Close app and go home"
                    className="absolute inset-x-0 bottom-0 z-10 flex h-7 items-center justify-center bg-gradient-to-t from-warm-white to-transparent focus-visible:outline-none [&:focus-visible>span]:bg-burnt-orange"
                  >
                    <span className="h-1.5 w-32 rounded-full bg-charcoal/80" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
