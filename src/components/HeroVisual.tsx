"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import ShaderBackground from "./ShaderBackground";

const NightValleyBackground = dynamic(() => import("./night-valley/NightValleyBackground"), { ssr: false });

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function HeroVisual({ active = true }: { active?: boolean }) {
  const [useValley, setUseValley] = useState(false);

  useEffect(() => {
    // One-time client-only capability check (window/WebGL are unavailable
    // during SSR), not state synchronized from an external subscription —
    // the cascading extra render is the unavoidable cost of that.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUseValley(!reducedMotion && supportsWebGL());
  }, []);

  return useValley ? <NightValleyBackground active={active} /> : <ShaderBackground />;
}
