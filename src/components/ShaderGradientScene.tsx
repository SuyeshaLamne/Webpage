"use client";

import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";

export default function ShaderGradientScene() {
  return (
    <ShaderGradientCanvas style={{ position: "absolute", inset: 0 }} pixelDensity={1.5} fov={45}>
      <ShaderGradient
        control="props"
        type="plane"
        animate="on"
        uSpeed={0.15}
        uStrength={1.4}
        uDensity={1.2}
        uFrequency={2.8}
        color1="#FAF7F2"
        color2="#D97757"
        color3="#F0B49A"
        cDistance={5.2}
        cPolarAngle={125}
        cAzimuthAngle={0}
        lightType="3d"
        grain="on"
        grainBlending={0.25}
      />
    </ShaderGradientCanvas>
  );
}
