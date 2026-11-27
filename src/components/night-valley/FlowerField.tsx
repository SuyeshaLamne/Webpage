"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildFlowerField } from "./terrain";
import { transition } from "./transitionState";

const VERTEX = /* glsl */ `
  attribute float aSeed;
  attribute float aHue;
  attribute float aScale;

  uniform float uTime;
  uniform vec2 uMouseNDC;
  uniform float uDisperse;
  uniform float uPixelRatio;

  varying float vHue;
  varying float vGlow;

  void main() {
    vec3 pos = position;

    // gentle sway so the field feels alive
    pos.x += sin(uTime * 0.4 + aSeed) * 0.06;
    pos.y += sin(uTime * 0.6 + aSeed * 1.7) * 0.05;

    // dispersing into floating particles on hover-pause
    pos.y += uDisperse * (1.5 + aSeed * 0.8);
    pos.x += uDisperse * sin(aSeed * 3.0) * 2.5;
    pos.z += uDisperse * cos(aSeed * 2.0) * 2.5;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    // screen-space push away from the cursor, strongest when close
    vec2 ndc = clip.xy / clip.w;
    vec2 toPoint = ndc - uMouseNDC;
    float screenDist = length(toPoint * vec2(1.77, 1.0));
    float push = smoothstep(0.35, 0.0, screenDist);
    vec2 pushDir = screenDist > 0.0001 ? normalize(toPoint) : vec2(0.0);
    clip.xy += pushDir * push * 0.12 * clip.w;

    float dist = -mv.z;
    // flowers bloom from small to full size as they near the camera
    float bloom = smoothstep(42.0, 6.0, dist);
    float size = aScale * bloom * (1.0 - uDisperse * 0.4) + 0.02;
    size *= 1.0 - push * 0.3;

    gl_Position = clip;
    gl_PointSize = size * uPixelRatio * (300.0 / max(dist, 1.0));

    vHue = aHue;
    vGlow = 0.35 + push * 0.65 + bloom * 0.15;
  }
`;

const FRAGMENT = /* glsl */ `
  precision mediump float;
  varying float vHue;
  varying float vGlow;

  uniform vec3 uColorA;
  uniform vec3 uColorB;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv) * 2.0;
    float alpha = smoothstep(1.0, 0.0, d);
    alpha = pow(alpha, 1.6);

    vec3 color = mix(uColorA, uColorB, vHue);
    gl_FragColor = vec4(color * vGlow * 1.4, alpha * vGlow);
  }
`;

export default function FlowerField() {
  const field = useMemo(() => buildFlowerField(4200, 160, 14), []);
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
      uColorA: { value: new THREE.Color("#52e6c1") },
      uColorB: { value: new THREE.Color("#7c9cff") },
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
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
