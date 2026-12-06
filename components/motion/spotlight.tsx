"use client";

import { cn } from "@/lib/utils";

/** Classes for a soft sand glow that follows the mouse; pair with `onSpotlightMove`. */
export const spotlightClass =
  "relative isolate before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-300 before:[background:radial-gradient(420px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_oklch,var(--sand)_55%,transparent),transparent_70%)] hover:before:opacity-100";

/** Writes the pointer position to CSS variables, so the glow never re-renders React. */
export function onSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
}

export function Spotlight({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div onPointerMove={onSpotlightMove} className={cn(spotlightClass, className)}>
      {children}
    </div>
  );
}
