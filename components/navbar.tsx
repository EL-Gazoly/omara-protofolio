"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { MenuIcon } from "lucide-react";

import { Logo } from "@/components/logo";
import { CommandTrigger } from "@/components/command/command-trigger";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contact, nav, profile } from "@/data/portfolio";

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-40 w-full border-b border-beige-gray bg-background/80 backdrop-blur"
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <Logo title="" />
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm text-stone-gray transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-burnt-orange after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <CommandTrigger />
          </li>
          <li>
            <a
              href={contact.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-charcoal px-4 py-2 text-sm font-medium text-warm-white transition-colors hover:bg-burnt-orange"
            >
              CV<span className="sr-only"> (opens Google Drive in a new tab)</span>
            </a>
          </li>
        </ul>

        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" />}
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="right" className="p-6">
            <SheetTitle>Menu</SheetTitle>
            <ul className="mt-4 flex flex-col gap-4">
              {nav.map((link) => (
                <li key={link.href}>
                  <SheetClose nativeButton={false} render={<a href={link.href} className="text-lg" />}>{link.label}</SheetClose>
                </li>
              ))}
              <li>
                <a href={contact.cvUrl} target="_blank" rel="noopener noreferrer" className="text-lg text-burnt-orange">
                  Download CV<span className="sr-only"> (opens Google Drive in a new tab)</span>
                </a>
              </li>
            </ul>
          </SheetContent>
        </Sheet>
      </nav>
      {/* reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-burnt-orange"
      />
    </motion.header>
  );
}
