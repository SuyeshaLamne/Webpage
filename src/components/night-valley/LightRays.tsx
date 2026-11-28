"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const RAY_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RAY_FRAGMENT = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    float horiz = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
    float vert = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
    float a = horiz * horiz * vert * uOpacity;
    gl_FragColor = vec4(uColor, a);
  }
`;

type Ray = { x: number; z: number; seed: number; width: number; height: number };

export default function LightRays() {
  const rays: Ray[] = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        x: (Math.random() - 0.5) * 18,
        z: -10 - Math.random() * 130,
        seed: i * 1.37,
        width: 1.6 + Math.random() * 1.4,
        height: 14 + Math.random() * 6,
      })),
    []
  );

  return (
    <group>
      {rays.map((ray, i) => (
        <RayMesh key={i} ray={ray} />
      ))}
    </group>
  );
}

function RayMesh({ ray }: { ray: Ray }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#ffe9c2") },
      uOpacity: { value: 0.05 },
    }),
    []
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05 + ray.seed) * 0.15;
  });

  return (
    <mesh ref={meshRef} position={[ray.x, ray.height / 2 - 1, ray.z]} rotation={[0, 0, 0.08]}>
      <planeGeometry args={[ray.width, ray.height]} />
      <shaderMaterial
        vertexShader={RAY_VERTEX}
        fragmentShader={RAY_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
