"use client";

import { useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PETAL_VERTEX, PETAL_FRAGMENT } from "./petalShader";

const COUNT = 260;

function buildField() {
  const positions = new Float32Array(COUNT * 3);
  const seeds = new Float32Array(COUNT);
  const hues = new Float32Array(COUNT);
  const scales = new Float32Array(COUNT);

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 2] = -2 - Math.random() * 18;
    seeds[i] = Math.random() * Math.PI * 2;
    hues[i] = Math.random();
    scales[i] = 0.6 + Math.random() * 1.1;
  }

  return { positions, seeds, hues, scales };
}

function AmbientPoints() {
  const field = useMemo(() => buildField(), []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(field.positions, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(field.seeds, 1));
    geo.setAttribute("aHue", new THREE.BufferAttribute(field.hues, 1));
    geo.setAttribute("aScale", new THREE.BufferAttribute(field.scales, 1));
    return geo;
  }, [field]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouseNDC: { value: new THREE.Vector2(2, 2) },
      uDisperse: { value: 0 },
      uPixelRatio: { value: 1 },
      uBloomFar: { value: 22.0 },
      uBloomNear: { value: 2.0 },
      uSizeMul: { value: 0.65 },
      uReactive: { value: 0.8 },
      uColorA: { value: new THREE.Color("#c9a3f0") },
      uColorB: { value: new THREE.Color("#f3d873") },
      uColorC: { value: new THREE.Color("#f5a0c4") },
      uLobes: { value: 5.0 },
      uStretch: { value: 1.0 },
      uCenterGlow: { value: 1.0 },
      uBrightness: { value: 1.0 },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    if (state.pointer.x !== 0 || state.pointer.y !== 0) {
      uniforms.uMouseNDC.value.set(state.pointer.x, state.pointer.y);
    }
    uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        vertexShader={PETAL_VERTEX}
        fragmentShader={PETAL_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function AmbientScene() {
  return (
    <Canvas
      camera={{ fov: 50, near: 0.1, far: 30, position: [0, 0, 0] }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <AmbientPoints />
    </Canvas>
  );
}
