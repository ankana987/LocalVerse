import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ORB_COLORS = [
  '#a855f7', // glowing purple
  '#c4b5fd', // lavender
  '#22d3ee', // cyan
  '#34d399', // emerald green
  '#60a5fa', // soft blue
];

const ORB_CONFIGS = [
  // Above trees, pathways, riverbanks, and outer edges (never blocking player paths)
  { center: [-14.5, 4.6, -13.5], radius: 0.24, mode: 'vertical', speed: 0.55, amp: 0.65, color: 0 },
  { center: [-14.2, 4.8, 13.5], radius: 0.28, mode: 'circle', speed: 0.35, amp: 1.1, color: 1 },
  { center: [14.5, 4.7, -13.5], radius: 0.25, mode: 'horizontal', speed: 0.45, amp: 0.9, color: 2 },
  { center: [14.2, 5.0, 13.8], radius: 0.3, mode: 'circle', speed: 0.32, amp: 1.2, color: 3 },
  { center: [-7.5, 3.4, -4.2], radius: 0.19, mode: 'vertical', speed: 0.65, amp: 0.55, color: 4 },
  { center: [7.5, 3.5, 4.2], radius: 0.21, mode: 'horizontal', speed: 0.48, amp: 0.85, color: 0 },
  { center: [-1.4, 2.5, -6.5], radius: 0.18, mode: 'horizontal', speed: 0.5, amp: 1.2, color: 2 },
  { center: [1.4, 2.6, 8.2], radius: 0.22, mode: 'vertical', speed: 0.6, amp: 0.5, color: 3 },
  { center: [0.0, 3.3, -12.2], radius: 0.24, mode: 'circle', speed: 0.4, amp: 1.4, color: 1 },
  { center: [-15.8, 3.2, -1.0], radius: 0.27, mode: 'vertical', speed: 0.5, amp: 0.7, color: 4 },
  { center: [15.8, 3.4, 0.5], radius: 0.26, mode: 'horizontal', speed: 0.42, amp: 0.8, color: 1 },
  { center: [-11.5, 5.4, -7.5], radius: 0.22, mode: 'circle', speed: 0.38, amp: 1.6, color: 3 },
  { center: [-11.5, 5.5, 7.5], radius: 0.23, mode: 'circle', speed: -0.36, amp: 1.6, color: 0 },
  { center: [11.5, 5.4, -7.5], radius: 0.22, mode: 'circle', speed: 0.38, amp: 1.6, color: 2 },
  { center: [11.5, 5.5, 7.5], radius: 0.23, mode: 'circle', speed: -0.36, amp: 1.6, color: 4 },
  { center: [-4.6, 2.7, -9.2], radius: 0.16, mode: 'vertical', speed: 0.7, amp: 0.45, color: 2 },
  { center: [4.6, 2.8, 11.5], radius: 0.18, mode: 'vertical', speed: 0.62, amp: 0.5, color: 1 },
  { center: [-17.5, 2.1, -9.0], radius: 0.32, mode: 'vertical', speed: 0.42, amp: 0.85, color: 0 },
  { center: [17.5, 2.3, 9.0], radius: 0.3, mode: 'vertical', speed: 0.46, amp: 0.85, color: 3 },
  { center: [-6.0, 4.9, -15.2], radius: 0.25, mode: 'horizontal', speed: 0.4, amp: 1.1, color: 4 },
  { center: [6.0, 5.1, 15.2], radius: 0.25, mode: 'horizontal', speed: -0.4, amp: 1.1, color: 2 },
  { center: [0.0, 2.4, 15.5], radius: 0.22, mode: 'vertical', speed: 0.58, amp: 0.6, color: 2 },
];

export function FloatingOrbs() {
  const orbRefs = useRef([]);
  const trailRefs = useRef([]);
  const configs = useMemo(() => ORB_CONFIGS, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < configs.length; i += 1) {
      const group = orbRefs.current[i];
      if (!group) continue;
      const cfg = configs[i];
      const phase = i * 1.15;
      const [cx, cy, cz] = cfg.center;

      let x = cx;
      let y = cy;
      let z = cz;

      if (cfg.mode === 'vertical') {
        y = cy + Math.sin(t * cfg.speed + phase) * cfg.amp;
        x = cx + Math.cos(t * cfg.speed * 0.5 + phase) * 0.18;
      } else if (cfg.mode === 'horizontal') {
        x = cx + Math.sin(t * cfg.speed + phase) * cfg.amp;
        y = cy + Math.cos(t * cfg.speed * 0.8 + phase) * 0.25;
      } else {
        // Gentle circular path
        x = cx + Math.cos(t * cfg.speed + phase) * cfg.amp;
        z = cz + Math.sin(t * cfg.speed + phase) * cfg.amp;
        y = cy + Math.sin(t * 0.7 + phase) * 0.3;
      }

      group.position.set(x, y, z);
      group.rotation.y = t * 0.45 + phase;
      group.rotation.x = Math.sin(t * 0.3 + phase) * 0.25;

      const trail = trailRefs.current[i];
      if (trail) {
        trail.rotation.z = -t * 0.65 + phase;
      }
    }
  });

  return (
    <group>
      {configs.map((cfg, idx) => {
        const hex = ORB_COLORS[cfg.color];
        return (
          <group
            key={idx}
            ref={(el) => {
              orbRefs.current[idx] = el;
            }}
            position={cfg.center}
          >
            {/* Inner translucent glowing core */}
            <mesh>
              <sphereGeometry args={[cfg.radius, 16, 16]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={hex}
                emissiveIntensity={1.65}
                transparent
                opacity={0.82}
                roughness={0.15}
              />
            </mesh>

            {/* Soft outer magical glow halo */}
            <mesh scale={1.75}>
              <sphereGeometry args={[cfg.radius, 14, 14]} />
              <meshBasicMaterial
                color={hex}
                transparent
                opacity={0.22}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Subtle orbiting micro-particle trail ring */}
            <group
              ref={(el) => {
                trailRefs.current[idx] = el;
              }}
            >
              <mesh position={[cfg.radius * 1.9, 0.06, 0]}>
                <boxGeometry args={[0.055, 0.055, 0.055]} />
                <meshBasicMaterial
                  color="#ffffff"
                  transparent
                  opacity={0.75}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[-cfg.radius * 1.7, -0.08, 0.05]}>
                <boxGeometry args={[0.04, 0.04, 0.04]} />
                <meshBasicMaterial
                  color={hex}
                  transparent
                  opacity={0.7}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}
