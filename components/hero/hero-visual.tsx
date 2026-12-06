"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { PhoneFallback } from "./phone-fallback";

// Three.js stays out of the server render and the initial bundle.
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false, loading: () => <PhoneFallback /> });

type Mode = "pending" | "static" | "lite" | "full";

// Below this width the static CSS phone is used: the 3D scene is too costly for a mobile CPU budget.
const MIN_3D_WIDTH = 768;

/** Picks the 3D scene only on capable devices; everything else gets the static phone. */
function detectMode(): Mode {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const lowPower =
    (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) < 4 || nav.connection?.saveData === true;
  if (reduced || lowPower || window.innerWidth < MIN_3D_WIDTH) return "static";
  const canvas = document.createElement("canvas");
  if (!(canvas.getContext("webgl2") || canvas.getContext("webgl"))) return "static";
  // Tablets and small laptops get fewer particles.
  return window.innerWidth < 1100 ? "lite" : "full";
}

export function HeroVisual() {
  const [mode, setMode] = useState<Mode>("pending");

  useEffect(() => {
    // Wait for the browser to be idle so the canvas never competes with first paint.
    const start = () => setMode(detectMode());
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 1500 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(start, 300);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="relative h-full w-full">
      {mode === "full" || mode === "lite" ? (
        <HeroScene particleCount={mode === "lite" ? 140 : 380} />
      ) : (
        <PhoneFallback />
      )}
    </div>
  );
}
