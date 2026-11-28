"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/components/ThemeProvider";

const AmbientScene = dynamic(() => import("./AmbientScene"), { ssr: false });

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function AmbientBackdrop() {
  const { theme } = useTheme();
  const [ready, setReady] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(!reducedMotion && supportsWebGL());
  }, []);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-10% 0px -10% 0px",
      threshold: 0,
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!ready || theme !== "dark" || !pastHero) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-60">
      <AmbientScene />
    </div>
  );
}
