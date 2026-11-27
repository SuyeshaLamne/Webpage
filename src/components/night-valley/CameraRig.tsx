"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { terrainHeight } from "./terrain";
import { transition } from "./transitionState";

const AUTOPLAY_SPEED = 0.55; // units/sec forward drift when idle
const MAX_Z = 150;

export default function CameraRig() {
  const { camera } = useThree();
  const zRef = useRef(0);
  const velocityRef = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      velocityRef.current += e.deltaY * 0.0025;
    };
    let lastTouchY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (lastTouchY == null) return;
      const y = e.touches[0]?.clientY ?? lastTouchY;
      velocityRef.current += (lastTouchY - y) * 0.05;
      lastTouchY = y;
    };
    const onTouchEnd = () => {
      lastTouchY = null;
    };
    const onPointerMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  useFrame((_state, delta) => {
    // ease the shared hover-transition value once per frame
    transition.value += (transition.target - transition.value) * 0.04;
    const flying = 1 - transition.value;

    // decay scroll-driven velocity back toward the idle autoplay speed
    velocityRef.current += (AUTOPLAY_SPEED - velocityRef.current) * 0.02;
    const speed = velocityRef.current * flying;

    zRef.current = Math.min(MAX_Z, Math.max(0, zRef.current + speed * delta));
    const z = -zRef.current;

    const wander = Math.sin(zRef.current * 0.03) * 1.6;
    const height = terrainHeight(wander, z) + 2.1;

    camera.position.x += (wander - camera.position.x) * 0.02;
    camera.position.y += (height - camera.position.y) * 0.03;
    camera.position.z = z;

    const lookYaw = mouse.current.x * 0.18;
    const lookPitch = -mouse.current.y * 0.08;
    camera.rotation.x += (lookPitch - camera.rotation.x) * 0.04;
    camera.rotation.y += (lookYaw - camera.rotation.y) * 0.04;

    const vignette = Math.min(1, Math.abs(speed) / 3);
    document.documentElement.style.setProperty("--nv-vignette", (0.35 + vignette * 0.25).toFixed(3));
  });

  return null;
}
