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
  varying float vBloom;
  varying float vRot;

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
    gl_PointSize = size * uPixelRatio * (420.0 / max(dist, 1.0));

    vHue = aHue;
    vGlow = 0.35 + push * 0.65 + bloom * 0.15;
    vBloom = bloom;
    vRot = aSeed * 1.7;
  }
`;

const FRAGMENT = /* glsl */ `
  precision mediump float;
  varying float vHue;
  varying float vGlow;
  varying float vBloom;
  varying float vRot;

  uniform vec3 uColorA;
  uniform vec3 uColorB;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;

    float ca = cos(vRot);
    float sa = sin(vRot);
    uv = mat2(ca, -sa, sa, ca) * uv;

    float r = length(uv) * 2.4;
    float theta = atan(uv.y, uv.x);

    // five-lobed blossom outline; buds (low vBloom) stay nearly round,
    // full blooms (close to camera) resolve into distinct petals
    float lobes = 0.62 + 0.38 * cos(theta * 5.0);
    float petalEdge = mix(0.78, lobes, vBloom);
    float petals = smoothstep(petalEdge, petalEdge - 0.22, r);

    // bright stamen at the center
    float center = smoothstep(0.26, 0.0, r);

    float alpha = max(petals, center * 0.9);
    if (alpha < 0.02) discard;

    vec3 petalColor = mix(uColorA, uColorB, vHue);
    vec3 color = mix(petalColor, vec3(1.0), center * 0.7);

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
