"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { terrainHeight } from "./terrain";

const LOW_COLOR = new THREE.Color("#050a10");
const HIGH_COLOR = new THREE.Color("#1f3d3a");

export default function Terrain() {
  const geometry = useMemo(() => {
    const width = 60;
    const length = 180;
    const segW = 60;
    const segL = 120;
    const geo = new THREE.PlaneGeometry(width, length, segW, segL);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -length / 2 + 10);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = terrainHeight(x, z);
      pos.setY(i, y);

      // moonlit ridges, dark valley floor
      const t = THREE.MathUtils.smoothstep(y, -2.2, 1.0);
      tmp.copy(LOW_COLOR).lerp(HIGH_COLOR, t);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh geometry={geometry} receiveShadow={false}>
      <meshStandardMaterial
        vertexColors
        emissive={LOW_COLOR}
        emissiveIntensity={0.25}
        roughness={1}
        metalness={0}
        fog
      />
    </mesh>
  );
}
