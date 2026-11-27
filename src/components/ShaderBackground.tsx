"use client";

import dynamic from "next/dynamic";

const ShaderGradientScene = dynamic(() => import("./ShaderGradientScene"), { ssr: false });

export default function ShaderBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Overscan slightly so the plane's finite edge never shows inside the viewport. */}
      <div style={{ position: "absolute", top: "-20%", left: "-20%", width: "140%", height: "140%" }}>
        <ShaderGradientScene />
      </div>
    </div>
  );
}
