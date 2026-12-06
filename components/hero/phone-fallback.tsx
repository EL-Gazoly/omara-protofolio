/** Static, CSS-only phone shown before the 3D scene loads and on reduced-motion / low-power devices. */
export function PhoneFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div className="absolute aspect-square h-[78%] max-h-[420px] rounded-full border-2 border-burnt-orange/40" />
      <div className="relative h-[68%] max-h-[440px] aspect-[9/19] -rotate-6 rounded-[2.2rem] bg-charcoal p-2 shadow-2xl shadow-charcoal/20">
        <div className="flex h-full flex-col gap-3 rounded-[1.8rem] bg-warm-white p-4 pt-8">
          <div className="h-2 w-1/3 rounded-full bg-stone-gray/50" />
          <div className="h-4 w-2/3 rounded-full bg-charcoal" />
          <div className="flex h-1/4 items-end gap-1.5 rounded-2xl bg-charcoal p-3">
            {[40, 70, 55, 85, 60, 95, 50].map((h, i) => (
              <div
                key={i}
                className={i === 5 ? "flex-1 rounded bg-burnt-orange" : "flex-1 rounded bg-sand"}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-xl bg-beige-gray p-2">
              <div className={i === 0 ? "size-7 rounded-lg bg-burnt-orange" : "size-7 rounded-lg bg-sand"} />
              <div className="h-2 flex-1 rounded-full bg-charcoal/70" />
            </div>
          ))}
          <div className="mt-auto h-9 rounded-full bg-charcoal" />
        </div>
      </div>
    </div>
  );
}
