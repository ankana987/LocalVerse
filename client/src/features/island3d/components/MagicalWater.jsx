import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RIVER_BOUNDS } from '../data/islandWorldConfig';

const WATER_VERTEX_SHADER = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave1 = sin(pos.x * 1.9 + uTime * 1.8) * 0.045;
    float wave2 = cos(pos.y * 1.3 - uTime * 2.2) * 0.045;
    pos.z += wave1 + wave2;
    vWave = wave1 + wave2;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const WATER_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vec3 deepBlue = vec3(0.08, 0.36, 0.64);
    vec3 turquoise = vec3(0.12, 0.72, 0.78);
    vec3 shimmer = vec3(0.68, 0.96, 1.0);

    float flow = sin(vUv.y * 26.0 - uTime * 2.6 + sin(vUv.x * 10.0) * 1.5);
    float crest = smoothstep(0.03, 0.085, vWave) * 0.55 + smoothstep(0.65, 0.98, flow) * 0.32;

    vec3 color = mix(deepBlue, turquoise, 0.45 + vWave * 4.5);
    color = mix(color, shimmer, clamp(crest, 0.0, 0.75));

    // Subtle magical sky/moonlight reflection shimmer along river center
    float centerGlow = 1.0 - abs(vUv.x - 0.5) * 1.8;
    color += vec3(0.14, 0.28, 0.42) * max(centerGlow, 0.0) * 0.35;

    gl_FragColor = vec4(color, 0.86);
  }
`;

const SPARKLE_COUNT = 28;

export function MagicalWater() {
  const waterUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const waterfallUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const sparklesRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const sparkles = useMemo(
    () =>
      Array.from({ length: SPARKLE_COUNT }, (_, idx) => ({
        baseX: ((idx % 7) - 3) * 0.85,
        baseZ: -15 + (idx / SPARKLE_COUNT) * 30,
        speed: 0.45 + (idx % 5) * 0.14,
        phase: idx * 0.75,
        size: 0.045 + (idx % 3) * 0.02,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    waterUniforms.uTime.value = t;
    waterfallUniforms.uTime.value = t;

    const inst = sparklesRef.current;
    if (!inst) return;

    for (let i = 0; i < SPARKLE_COUNT; i += 1) {
      const s = sparkles[i];
      const y =
        RIVER_BOUNDS.waterY + 0.25 + ((t * s.speed + s.phase) % 1.4);
      const x = s.baseX + Math.sin(t * 0.9 + s.phase) * 0.35;
      const z = s.baseZ + Math.cos(t * 0.6 + s.phase) * 0.25;
      const life = ((t * s.speed + s.phase) % 1.4) / 1.4;
      const scale = s.size * Math.sin(life * Math.PI);

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(Math.max(scale, 0.001));
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Animated River Surface */}
      <mesh
        position={[0, RIVER_BOUNDS.waterY, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[6.4, 34.4, 24, 64]} />
        <shaderMaterial
          transparent
          uniforms={waterUniforms}
          vertexShader={WATER_VERTEX_SHADER}
          fragmentShader={WATER_FRAGMENT_SHADER}
        />
      </mesh>

      {/* Cascading Magical Waterfall at South River Edge */}
      <mesh position={[0, -3.5, 17.25]}>
        <planeGeometry args={[6.2, 6.5, 16, 20]} />
        <shaderMaterial
          transparent
          side={THREE.DoubleSide}
          uniforms={waterfallUniforms}
          vertexShader={WATER_VERTEX_SHADER}
          fragmentShader={WATER_FRAGMENT_SHADER}
        />
      </mesh>

      {/* Soft Glowing Riverbank Light Sprites / Water Sparkles */}
      <instancedMesh ref={sparklesRef} args={[null, null, SPARKLE_COUNT]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color="#a5f3fc"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}
