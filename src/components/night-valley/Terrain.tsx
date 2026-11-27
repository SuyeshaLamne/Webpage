"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { terrainHeight } from "./terrain";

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
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, terrainHeight(x, z));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh geometry={geometry} receiveShadow={false}>
      <meshStandardMaterial color="#060b10" roughness={1} metalness={0} fog />
    </mesh>
  );
}
