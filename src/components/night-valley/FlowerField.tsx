"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildFlowerField } from "./terrain";
import { transition } from "./transitionState";
import { PETAL_VERTEX, PETAL_FRAGMENT } from "./petalShader";

export default function FlowerField() {
  const field = useMemo(() => buildFlowerField(6500, 170, 15), []);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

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
      uBloomFar: { value: 42.0 },
      uBloomNear: { value: 6.0 },
      uSizeMul: { value: 1.0 },
      uReactive: { value: 1.0 },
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
    uniforms.uMouseNDC.value.set(state.pointer.x, state.pointer.y);
    uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
    uniforms.uDisperse.value = transition.value;
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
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
