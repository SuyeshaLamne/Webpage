import { SimplexNoise } from "three-stdlib";

const noise = new SimplexNoise();

/** Rolling-hills height field for the valley floor. */
export function terrainHeight(x: number, z: number): number {
  const big = noise.noise(x * 0.02, z * 0.02) * 3.2;
  const mid = noise.noise(x * 0.06 + 50, z * 0.06 + 50) * 1.1;
  const small = noise.noise(x * 0.2 + 100, z * 0.2 + 100) * 0.25;
  return big + mid + small - 2.5;
}

export type FlowerField = {
  positions: Float32Array;
  seeds: Float32Array;
  hues: Float32Array;
  scales: Float32Array;
  count: number;
};

/**
 * Scatters flowers across a long strip of valley (the camera flies along -Z),
 * biased so density increases slightly toward the path's edges (a "valley" feel).
 */
export function buildFlowerField(count: number, length: number, width: number): FlowerField {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const hues = new Float32Array(count);
  const scales = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const t = Math.random();
    const side = (Math.random() < 0.5 ? -1 : 1) * Math.pow(Math.random(), 0.6);
    const x = side * width;
    const z = -t * length;
    const y = terrainHeight(x, z) + 0.15 + Math.random() * 0.2;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    seeds[i] = Math.random() * Math.PI * 2;
    hues[i] = Math.random();
    scales[i] = 0.55 + Math.random() * 1.0;
  }

  return { positions, seeds, hues, scales, count };
}
