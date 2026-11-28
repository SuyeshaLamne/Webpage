/**
 * Shared point-sprite shader for flowers and leaves: handles sway, the
 * screen-space cursor-repulsion push, hover-disperse, and distance-based
 * bloom sizing in the vertex stage; renders a procedural lobed blossom (or
 * elongated leaf, via uLobes/uStretch) in the fragment stage.
 */

export const PETAL_VERTEX = /* glsl */ `
  attribute float aSeed;
  attribute float aHue;
  attribute float aScale;

  uniform float uTime;
  uniform vec2 uMouseNDC;
  uniform float uDisperse;
  uniform float uPixelRatio;
  uniform float uBloomFar;
  uniform float uBloomNear;
  uniform float uSizeMul;
  uniform float uReactive;

  varying float vHue;
  varying float vGlow;
  varying float vBloom;
  varying float vRot;

  void main() {
    vec3 pos = position;

    pos.x += sin(uTime * 0.4 + aSeed) * 0.06;
    pos.y += sin(uTime * 0.6 + aSeed * 1.7) * 0.05;

    pos.y += uDisperse * (1.5 + aSeed * 0.8);
    pos.x += uDisperse * sin(aSeed * 3.0) * 2.5;
    pos.z += uDisperse * cos(aSeed * 2.0) * 2.5;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    vec2 ndc = clip.xy / clip.w;
    vec2 toPoint = ndc - uMouseNDC;
    float screenDist = length(toPoint * vec2(1.77, 1.0));
    float push = smoothstep(0.35, 0.0, screenDist) * uReactive;
    vec2 pushDir = screenDist > 0.0001 ? normalize(toPoint) : vec2(0.0);
    clip.xy += pushDir * push * 0.12 * clip.w;

    float dist = -mv.z;
    float bloom = smoothstep(uBloomFar, uBloomNear, dist);
    float size = aScale * bloom * (1.0 - uDisperse * 0.4) + 0.02;
    size *= 1.0 - push * 0.3;

    gl_Position = clip;
    gl_PointSize = size * uSizeMul * uPixelRatio * (420.0 / max(dist, 1.0));

    vHue = aHue;
    vGlow = 0.35 + push * 0.65 + bloom * 0.15;
    vBloom = bloom;
    vRot = aSeed * 1.7;
  }
`;

export const PETAL_FRAGMENT = /* glsl */ `
  precision mediump float;
  varying float vHue;
  varying float vGlow;
  varying float vBloom;
  varying float vRot;

  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uLobes;
  uniform float uStretch;
  uniform float uCenterGlow;
  uniform float uBrightness;

  vec3 triHue(float t) {
    float band = t * 3.0;
    if (band < 1.0) return mix(uColorA, uColorB, band);
    if (band < 2.0) return mix(uColorB, uColorC, band - 1.0);
    return mix(uColorC, uColorA, band - 2.0);
  }

  void main() {
    vec2 uv = gl_PointCoord - 0.5;

    float ca = cos(vRot);
    float sa = sin(vRot);
    uv = mat2(ca, -sa, sa, ca) * uv;
    uv.y *= uStretch;

    float r = length(uv) * 2.4;
    float theta = atan(uv.y, uv.x);

    float lobes = 0.62 + 0.38 * cos(theta * uLobes);
    float petalEdge = mix(0.78, lobes, vBloom);
    float petals = smoothstep(petalEdge, petalEdge - 0.22, r);

    float center = smoothstep(0.26, 0.0, r) * uCenterGlow;

    float alpha = max(petals, center * 0.9);
    if (alpha < 0.02) discard;

    vec3 petalColor = triHue(vHue);
    vec3 color = mix(petalColor, vec3(1.0), center * 0.7);

    gl_FragColor = vec4(color * vGlow * 1.4 * uBrightness, alpha * vGlow);
  }
`;
