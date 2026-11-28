"use client";

import dynamic from "next/dynamic";

const NightValleyScene = dynamic(() => import("./NightValleyScene"), { ssr: false });

export default function NightValleyBackground({ active = true }: { active?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <NightValleyScene active={active} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 55%, transparent 40%, rgba(5,7,10,var(--nv-vignette, 0.4)) 100%)",
        }}
      />
    </div>
  );
}
