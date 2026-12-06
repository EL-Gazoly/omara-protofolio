import { cn } from "@/lib/utils";

/** Pass title="" when the logo sits next to visible text, so it is hidden from screen readers. */
/** "MO" monogram: geometric M in Warm White and an O ring in Burnt Orange on a Charcoal tile. */
export function Logo({ className, title = "Mostafa Omara" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("size-8", className)}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <rect width="64" height="64" rx="16" className="fill-charcoal" />
      <path
        d="M11 45V19l9 13 9-13v26"
        fill="none"
        className="stroke-warm-white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="32" r="9" fill="none" className="stroke-burnt-orange" strokeWidth="6" />
    </svg>
  );
}
