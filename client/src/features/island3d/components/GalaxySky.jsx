import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SKY_VERTEX_SHADER = `
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SKY_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec3(1.7, 9.2, 4.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

    // Core morning-galaxy palette: black-navy zenith -> midnight blue -> soft violet & dawn earth tones
    vec3 deepVoid = vec3(0.018, 0.024, 0.058);
    vec3 darkNavy = vec3(0.045, 0.082, 0.195);
    vec3 midnightBlue = vec3(0.085, 0.145, 0.320);
    vec3 softViolet = vec3(0.245, 0.165, 0.380);
    vec3 dawnWarmBrown = vec3(0.310, 0.215, 0.185);
    vec3 subtlePurple = vec3(0.190, 0.105, 0.315);
    vec3 hintCyan = vec3(0.085, 0.340, 0.420);
    vec3 hintEmerald = vec3(0.070, 0.255, 0.220);

    // Base vertical gradient from morning horizon up into cosmic midnight
    vec3 sky = mix(dawnWarmBrown, softViolet, smoothstep(0.38, 0.54, h));
    sky = mix(sky, midnightBlue, smoothstep(0.50, 0.72, h));
    sky = mix(sky, darkNavy, smoothstep(0.68, 0.88, h));
    sky = mix(sky, deepVoid, smoothstep(0.84, 1.0, h));

    // Warm morning sun glow subtly tucked along the eastern horizon
    float sunDir = max(dot(dir, normalize(vec3(0.82, 0.14, -0.55))), 0.0);
    float morningGlow = pow(sunDir, 5.0) * smoothstep(0.25, 0.65, 1.0 - abs(dir.y));
    sky += vec3(0.28, 0.18, 0.16) * morningGlow * 0.65;

    // Subtle drifting cosmic nebula bands (purple, blue, cyan, soft green)
    vec3 drift = dir * 2.6 + vec3(uTime * 0.008, uTime * 0.004, -uTime * 0.006);
    float neb1 = fbm(drift);
    float neb2 = fbm(drift * 1.45 + vec3(4.1, 2.3, 7.8));

    float upperMask = smoothstep(0.42, 0.92, h);
    sky = mix(sky, subtlePurple, smoothstep(0.45, 0.78, neb1) * 0.45 * upperMask);
    sky += hintCyan * smoothstep(0.56, 0.86, neb2) * 0.22 * upperMask;
    sky += hintEmerald * smoothstep(0.60, 0.88, neb1 * neb2 * 1.6) * 0.20 * upperMask;

    gl_FragColor = vec4(sky, 1.0);
  }
`;

const STAR_VERTEX_SHADER = `
  uniform float uTime;
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vTwinkle = 0.55 + 0.45 * sin(uTime * aSpeed + aPhase);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (240.0 / max(-mvPosition.z, 1.0)) * (0.8 + 0.35 * vTwinkle);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STAR_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, dist);
    glow = pow(glow, 1.8);
    gl_FragColor = vec4(vColor, glow * vTwinkle);
  }
`;

function createNebulaTexture(innerColor, outerColor) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    4,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.45, outerColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

const NEBULA_CLOUDS = [
  { pos: [-45, 32, -62], scale: [46, 26, 1], color: 'rgba(139, 92, 246, 0.16)', speed: 0.05 },
  { pos: [48, 28, -55], scale: [50, 28, 1], color: 'rgba(56, 189, 248, 0.13)', speed: -0.04 },
  { pos: [-55, 22, 42], scale: [44, 24, 1], color: 'rgba(99, 102, 241, 0.14)', speed: 0.035 },
  { pos: [42, 35, 52], scale: [48, 25, 1], color: 'rgba(168, 85, 247, 0.14)', speed: -0.045 },
  { pos: [0, 44, -68], scale: [58, 24, 1], color: 'rgba(45, 212, 191, 0.10)', speed: 0.03 },
];

export function GalaxySky() {
  const skyUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const starUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const nebulaGroupRef = useRef();

  const { starGeometry, nebulaTexture } = useMemo(() => {
    const count = 850;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#dbeafe'),
      new THREE.Color('#e9d5ff'),
      new THREE.Color('#a5f3fc'),
      new THREE.Color('#fde68a'),
      new THREE.Color('#a7f3d0'),
    ];

    for (let i = 0; i < count; i += 1) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      // Bias stars slightly above lower horizon while still surrounding the floating island
      const phi = Math.acos(2.0 * v - 1.0);
      const radius = 85 + Math.random() * 35;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      sizes[i] = 0.7 + Math.random() * 2.4;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.7 + Math.random() * 1.4;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geom.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geom.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const tex = createNebulaTexture('rgba(255,255,255,0.65)', 'rgba(200,220,255,0.18)');
    return { starGeometry: geom, nebulaTexture: tex };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    skyUniforms.uTime.value = t;
    starUniforms.uTime.value = t;
    if (nebulaGroupRef.current) {
      nebulaGroupRef.current.rotation.y = t * 0.008;
    }
  });

  return (
    <group>
      {/* Dreamy morning-galaxy sky dome */}
      <mesh renderOrder={-2}>
        <sphereGeometry args={[145, 32, 24]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          uniforms={skyUniforms}
          vertexShader={SKY_VERTEX_SHADER}
          fragmentShader={SKY_FRAGMENT_SHADER}
        />
      </mesh>

      {/* Hundreds of multi-size slowly twinkling stars */}
      <points geometry={starGeometry} frustumCulled={false}>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={starUniforms}
          vertexShader={STAR_VERTEX_SHADER}
          fragmentShader={STAR_FRAGMENT_SHADER}
        />
      </points>

      {/* Subtle purple, blue, and cyan nebula clouds */}
      <group ref={nebulaGroupRef}>
        {NEBULA_CLOUDS.map((cloud, idx) => (
          <sprite key={idx} position={cloud.pos} scale={cloud.scale}>
            <spriteMaterial
              map={nebulaTexture}
              color={cloud.color.replace(/rgba\(([^,]+),([^,]+),([^,]+),[^)]+\)/, 'rgb($1,$2,$3)')}
              opacity={0.16}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </sprite>
        ))}
      </group>
    </group>
  );
}
