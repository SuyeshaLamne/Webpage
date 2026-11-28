"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildFlowerField } from "./terrain";
import { transition } from "./transitionState";
import { PETAL_VERTEX, PETAL_FRAGMENT } from "./petalShader";

/** Smaller, duller, and visible from much farther back than the flowers. */
export default function Leaves() {
  const field = useMemo(() => buildFlowerField(3200, 170, 16), []);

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
      uMouseNDC: { value: new THREE.Vector2(0, 0) },
      uDisperse: { value: 0 },
      uPixelRatio: { value: 1 },
      uBloomFar: { value: 70.0 },
      uBloomNear: { value: 16.0 },
      uSizeMul: { value: 0.65 },
      uReactive: { value: 0.3 },
      uColorA: { value: new THREE.Color("#6fbf73") },
      uColorB: { value: new THREE.Color("#8fd98a") },
      uColorC: { value: new THREE.Color("#4f9e55") },
      uLobes: { value: 2.0 },
      uStretch: { value: 1.8 },
      uCenterGlow: { value: 0.15 },
      uBrightness: { value: 2.2 },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime * 0.6;
    uniforms.uMouseNDC.value.set(state.pointer.x, state.pointer.y);
    uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
    uniforms.uDisperse.value = transition.value * 0.4;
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
