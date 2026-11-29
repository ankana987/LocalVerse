import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const BIRD_FLOCK = [
  { radiusX: 21, radiusZ: 18, height: 10.5, speed: 0.22, phase: 0.0, bodyColor: '#e0f2fe', wingColor: '#93c5fd', scale: 0.85 },
  { radiusX: 22.5, radiusZ: 19, height: 11.2, speed: 0.22, phase: 0.35, bodyColor: '#f3e8ff', wingColor: '#c4b5fd', scale: 0.72 },
  { radiusX: 19.5, radiusZ: 17, height: 9.8, speed: 0.22, phase: 0.7, bodyColor: '#d1fae5', wingColor: '#6ee7b7', scale: 0.68 },
  { radiusX: 26, radiusZ: 22, height: 13.5, speed: -0.17, phase: 1.8, bodyColor: '#fef3c7', wingColor: '#fcd34d', scale: 0.82 },
  { radiusX: 27.5, radiusZ: 23.5, height: 14.0, speed: -0.17, phase: 2.15, bodyColor: '#e0f2fe', wingColor: '#67e8f9', scale: 0.7 },
  { radiusX: 16, radiusZ: 24, height: 12.2, speed: 0.19, phase: 4.1, bodyColor: '#fce7f3', wingColor: '#f9a8d4', scale: 0.78 },
  { radiusX: 17.5, radiusZ: 25, height: 12.7, speed: 0.19, phase: 4.45, bodyColor: '#ede9fe', wingColor: '#a78bfa', scale: 0.66 },
];

/**
 * Stylized low-poly / voxel sky birds gliding smoothly across the morning galaxy.
 */
export function SkyBirds() {
  const birdRefs = useRef([]);
  const leftWingRefs = useRef([]);
  const rightWingRefs = useRef([]);

  const birds = useMemo(() => BIRD_FLOCK, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < birds.length; i += 1) {
      const bird = birdRefs.current[i];
      if (!bird) continue;
      const cfg = birds[i];
      const angle = t * cfg.speed + cfg.phase;
      const x = Math.cos(angle) * cfg.radiusX;
      const z = Math.sin(angle) * cfg.radiusZ;
      const y = cfg.height + Math.sin(t * 0.9 + cfg.phase * 2) * 0.55;

      // Tangent direction for smooth forward orientation
      const dx = -Math.sin(angle) * cfg.radiusX * cfg.speed;
      const dz = Math.cos(angle) * cfg.radiusZ * cfg.speed;

      bird.position.set(x, y, z);
      bird.rotation.y = Math.atan2(dx, dz);
      bird.rotation.z = -Math.sign(cfg.speed) * 0.12;

      const flap = Math.sin(t * 6.8 + cfg.phase * 3.0) * 0.52;
      if (leftWingRefs.current[i]) leftWingRefs.current[i].rotation.z = flap;
      if (rightWingRefs.current[i]) rightWingRefs.current[i].rotation.z = -flap;
    }
  });

  return (
    <group>
      {birds.map((cfg, idx) => (
        <group
          key={idx}
          ref={(el) => {
            birdRefs.current[idx] = el;
          }}
          scale={cfg.scale}
        >
          {/* Voxel body */}
          <mesh>
            <boxGeometry args={[0.24, 0.18, 0.52]} />
            <meshStandardMaterial
              color={cfg.bodyColor}
              emissive={cfg.wingColor}
              emissiveIntensity={0.35}
            />
          </mesh>
          {/* Small beak */}
          <mesh position={[0, 0.02, 0.31]}>
            <boxGeometry args={[0.1, 0.08, 0.14]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
          {/* Left wing pivot */}
          <group
            ref={(el) => {
              leftWingRefs.current[idx] = el;
            }}
            position={[-0.12, 0.04, 0]}
          >
            <mesh position={[-0.26, 0, 0]}>
              <boxGeometry args={[0.48, 0.05, 0.28]} />
              <meshStandardMaterial
                color={cfg.wingColor}
                emissive={cfg.wingColor}
                emissiveIntensity={0.3}
              />
            </mesh>
          </group>
          {/* Right wing pivot */}
          <group
            ref={(el) => {
              rightWingRefs.current[idx] = el;
            }}
            position={[0.12, 0.04, 0]}
          >
            <mesh position={[0.26, 0, 0]}>
              <boxGeometry args={[0.48, 0.05, 0.28]} />
              <meshStandardMaterial
                color={cfg.wingColor}
                emissive={cfg.wingColor}
                emissiveIntensity={0.3}
              />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
