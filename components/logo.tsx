import { cn } from "@/lib/utils";

const M_PATH = "M20 45V20l12 14 12-14v25";

/** Pass title="" when the logo sits next to visible text, so it is hidden from screen readers. */
/** "Orbit" mark: a Warm White M on a Charcoal tile, circled by a tilted Burnt Orange orbit (echoes the hero's 3D orbit). */
export function Logo({ className, title = "Mostafa Omara" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("size-8", className)}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <rect width="64" height="64" rx="16" className="fill-charcoal" />
      {/* back half of the orbit, hidden behind the M by a charcoal halo */}
      <ellipse
        cx="32"
        cy="32"
        rx="27"
        ry="9"
        transform="rotate(-22 32 32)"
        fill="none"
        className="stroke-burnt-orange"
        strokeWidth="3.5"
      />
      <path d={M_PATH} fill="none" className="stroke-charcoal" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d={M_PATH} fill="none" className="stroke-warm-white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* front half of the orbit and its satellite */}
      <g transform="rotate(-22 32 32)">
        <path d="M5 32a27 9 0 0 0 54 0" fill="none" className="stroke-burnt-orange" strokeWidth="3.5" />
        <circle cx="59" cy="32" r="3.4" className="fill-burnt-orange" />
      </g>
    </svg>
  );
}
