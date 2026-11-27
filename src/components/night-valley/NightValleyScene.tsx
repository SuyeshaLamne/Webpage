"use client";

import { Canvas } from "@react-three/fiber";
import Terrain from "./Terrain";
import FlowerField from "./FlowerField";
import Dust from "./Dust";
import CameraRig from "./CameraRig";

export default function NightValleyScene() {
  return (
    <Canvas
      camera={{ fov: 55, near: 0.1, far: 120, position: [0, 2.1, 0] }}
      gl={{ antialias: true, alpha: false }}
      style={{ width: "100%", height: "100%", background: "#05070a" }}
    >
      <color attach="background" args={["#05070a"]} />
      <fog attach="fog" args={["#05070a", 8, 55]} />
      <ambientLight intensity={0.25} color="#8fb8ff" />
      <directionalLight position={[5, 8, -4]} intensity={0.3} color="#aecbff" />
      <Terrain />
      <FlowerField />
      <Dust />
      <CameraRig />
    </Canvas>
  );
}
