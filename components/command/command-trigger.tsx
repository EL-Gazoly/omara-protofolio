"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Search } from "lucide-react";

// The palette (cmdk + dialog) only downloads the first time someone opens it.
const CommandMenu = dynamic(() => import("./command-menu"), { ssr: false });

export function CommandTrigger() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  // ⌘ on Apple devices, Ctrl elsewhere; the server renders ⌘.
  const mac = useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        onPointerEnter={() => setLoaded(true)}
        className="flex items-center gap-2 rounded-full border border-beige-gray px-3 py-1.5 text-sm text-stone-gray transition-colors hover:border-charcoal hover:text-charcoal focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <Search className="size-3.5" aria-hidden="true" />
        <span className="sr-only">Open command menu</span>
        <kbd className="font-mono text-xs" aria-hidden="true">
          {mac ? "⌘" : "Ctrl "}K
        </kbd>
      </button>
      {loaded && <CommandMenu open={open} onOpenChange={setOpen} />}
    </>
  );
}
