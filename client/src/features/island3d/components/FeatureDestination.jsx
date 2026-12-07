import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { DESTINATION_IDS } from '../data/islandLocations';

const PARTICLE_COUNT = 14;

function BusinessRegistrationMesh({ glowMaterialsRef }) {
  const registerMat = (el) => {
    if (el && !glowMaterialsRef.current.includes(el)) {
      glowMaterialsRef.current.push(el);
    }
  };

  return (
    <group>
      {/* Wooden plinth & steps */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.32, 2.8]} />
        <meshStandardMaterial color="#6b4423" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.16, 2.3]} />
        <meshStandardMaterial color="#854d27" roughness={0.85} />
      </mesh>

      {/* Main timber & emerald pavilion body */}
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 1.2, 1.8]} />
        <meshStandardMaterial color="#1f3b2c" roughness={0.75} />
      </mesh>

      {/* Corner wooden pillars */}
      {[
        [-0.9, -0.9],
        [0.9, -0.9],
        [-0.9, 0.9],
        [0.9, 0.9],
      ].map(([px, pz], i) => (
        <mesh key={i} position={[px, 1.15, pz]} castShadow>
          <boxGeometry args={[0.24, 1.5, 0.24]} />
          <meshStandardMaterial color="#92400e" roughness={0.8} />
        </mesh>
      ))}

      {/* Emerald glowing roof tiers */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <boxGeometry args={[2.5, 0.34, 2.5]} />
        <meshStandardMaterial
          ref={registerMat}
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.45}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, 2.18, 0]} castShadow>
        <boxGeometry args={[1.65, 0.32, 1.65]} />
        <meshStandardMaterial
          ref={registerMat}
          color="#34d399"
          emissive="#10b981"
          emissiveIntensity={0.6}
          roughness={0.3}
        />
      </mesh>

      {/* Warm golden lantern accents on front */}
      {[-0.65, 0.65].map((lx, i) => (
        <mesh key={i} position={[lx, 1.2, 1.0]}>
          <boxGeometry args={[0.24, 0.32, 0.2]} />
          <meshStandardMaterial
            ref={registerMat}
            color="#fef08a"
            emissive="#fbbf24"
            emissiveIntensity={1.25}
          />
        </mesh>
      ))}
    </group>
  );
}

function DigitalStorefrontMesh({ glowMaterialsRef }) {
  const registerMat = (el) => {
    if (el && !glowMaterialsRef.current.includes(el)) {
      glowMaterialsRef.current.push(el);
    }
  };

  return (
    <group>
      {/* Lavender stone dais */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 0.32, 2.7]} />
        <meshStandardMaterial color="#3b2654" roughness={0.8} />
      </mesh>

      {/* Shop counter & backdrop */}
      <mesh position={[0, 0.88, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 1.15, 1.1]} />
        <meshStandardMaterial color="#4c1d95" roughness={0.65} />
      </mesh>

      {/* Striped purple & lavender awning */}
      {[-0.8, -0.27, 0.27, 0.8].map((ax, i) => (
        <mesh key={i} position={[ax, 1.62, 0.25]} rotation={[0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.52, 0.18, 1.45]} />
          <meshStandardMaterial
            ref={registerMat}
            color={i % 2 === 0 ? '#a855f7' : '#e9d5ff'}
            emissive={i % 2 === 0 ? '#9333ea' : '#c084fc'}
            emissiveIntensity={0.45}
          />
        </mesh>
      ))}

      {/* Small floating product displays */}
      {[
        { pos: [-0.85, 0.72, 0.75], color: '#f472b6' },
        { pos: [0, 0.78, 0.82], color: '#38bdf8' },
        { pos: [0.85, 0.72, 0.75], color: '#fcd34d' },
      ].map((item, i) => (
        <group key={i} position={item.pos}>
          <mesh position={[0, -0.25, 0]}>
            <boxGeometry args={[0.36, 0.3, 0.36]} />
            <meshStandardMaterial color="#2e1065" />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial
              ref={registerMat}
              color={item.color}
              emissive={item.color}
              emissiveIntensity={0.95}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function NearbyDiscoveryMesh({ glowMaterialsRef }) {
  const registerMat = (el) => {
    if (el && !glowMaterialsRef.current.includes(el)) {
      glowMaterialsRef.current.push(el);
    }
  };

  return (
    <group>
      {/* Octagonal-inspired cyan pedestal */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.32, 2.8]} />
        <meshStandardMaterial color="#164e63" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[2.0, 0.24, 2.0]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.7} />
      </mesh>

      {/* Central discovery beacon tower */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <boxGeometry args={[1.05, 1.4, 1.05]} />
        <meshStandardMaterial
          ref={registerMat}
          color="#0891b2"
          emissive="#06b6d4"
          emissiveIntensity={0.45}
          roughness={0.35}
        />
      </mesh>

      {/* Four glowing location marker corner totems */}
      {[
        [-0.95, -0.95],
        [0.95, -0.95],
        [-0.95, 0.95],
        [0.95, 0.95],
      ].map(([px, pz], i) => (
        <group key={i} position={[px, 0.85, pz]}>
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.9, 0.24]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, 0.6, 0]}>
            <octahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial
              ref={registerMat}
              color="#67e8f9"
              emissive="#22d3ee"
              emissiveIntensity={1.15}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function GroupBuyingMesh({ glowMaterialsRef }) {
  const registerMat = (el) => {
    if (el && !glowMaterialsRef.current.includes(el)) {
      glowMaterialsRef.current.push(el);
    }
  };

  return (
    <group>
      {/* Community plaza base */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.32, 2.8]} />
        <meshStandardMaterial color="#7c2d12" roughness={0.85} />
      </mesh>

      {/* Two side mini market stalls */}
      {[-0.95, 0.95].map((sx, i) => (
        <group key={i} position={[sx, 0.68, 0.15]}>
          <mesh castShadow>
            <boxGeometry args={[0.75, 0.72, 0.95]} />
            <meshStandardMaterial color="#9a3412" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[0.92, 0.2, 1.1]} />
            <meshStandardMaterial
              ref={registerMat}
              color={i === 0 ? '#f97316' : '#ec4899'}
              emissive={i === 0 ? '#ea580c' : '#db2777'}
              emissiveIntensity={0.55}
            />
          </mesh>
        </group>
      ))}

      {/* Central community arch */}
      <mesh position={[0, 1.32, -0.55]} castShadow>
        <boxGeometry args={[1.55, 1.75, 0.55]} />
        <meshStandardMaterial color="#831843" roughness={0.65} />
      </mesh>
      <mesh position={[0, 2.25, -0.55]} castShadow>
        <boxGeometry args={[2.1, 0.34, 0.85]} />
        <meshStandardMaterial
          ref={registerMat}
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={0.75}
        />
      </mesh>
    </group>
  );
}

function DestinationSymbol({ id }) {
  if (id === DESTINATION_IDS.BUSINESS_REGISTRATION) {
    // Golden guild briefcase / emblem
    return (
      <group>
        <mesh>
          <boxGeometry args={[0.7, 0.5, 0.28]} />
          <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.0} />
        </mesh>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.36, 0.16, 0.14]} />
          <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={1.1} />
        </mesh>
      </group>
    );
  }
  if (id === DESTINATION_IDS.DIGITAL_STOREFRONT) {
    // Lavender shopping crystal / bag emblem
    return (
      <group>
        <mesh>
          <boxGeometry args={[0.56, 0.62, 0.36]} />
          <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={1.05} />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <torusGeometry args={[0.18, 0.05, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#f3e8ff" emissive="#e9d5ff" emissiveIntensity={1.1} />
        </mesh>
      </group>
    );
  }
  if (id === DESTINATION_IDS.NEARBY_DISCOVERY) {
    // Cyan compass / location pin diamond
    return (
      <group>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.15} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.58, 0.045, 8, 24]} />
          <meshStandardMaterial color="#93c5fd" emissive="#3b82f6" emissiveIntensity={1.0} />
        </mesh>
      </group>
    );
  }
  // Group Buying: twin interlocked community gems
  return (
    <group>
      <mesh position={[-0.22, 0, 0]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#fb923c" emissive="#f97316" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0.22, 0, 0]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#f472b6" emissive="#ec4899" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.26, 0.26, 0.26]} />
        <meshStandardMaterial color="#fde047" emissive="#fbbf24" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

export function FeatureDestination({
  location,
  index,
  playerStateRef,
  isNear,
  isSelected,
  onHoverChange,
  onSelect,
}) {
  const floatGroupRef = useRef();
  const haloRef = useRef();
  const symbolRef = useRef();
  const ringRef = useRef();
  const particlesRef = useRef();
  const glowMaterialsRef = useRef([]);
  const [hovered, setHovered] = useState(false);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particleSeeds = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        angle: (i / PARTICLE_COUNT) * Math.PI * 2,
        radius: 1.05 + (i % 3) * 0.45,
        speed: 0.45 + (i % 4) * 0.14,
        offset: i * 0.31,
        size: 0.06 + (i % 3) * 0.02,
      })),
    []
  );

  const scaleRef = useRef(1);
  const phase = index * 1.45;
  const activeBoost = isNear || hovered || isSelected;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.1);

    // A. Gentle vertical sine-wave float (0.15 - 0.25 world units)
    if (floatGroupRef.current) {
      const floatY = Math.sin(t * 1.45 + phase) * 0.2;
      floatGroupRef.current.position.y = floatY;

      // B. Gentle breathing scale (1.0 -> 1.04 idle, ~1.09 on proximity/hover)
      const idleScale = 1.02 + Math.sin(t * 1.6 + phase) * 0.02;
      const targetScale = activeBoost ? idleScale + 0.06 : idleScale;
      scaleRef.current = THREE.MathUtils.lerp(
        scaleRef.current,
        targetScale,
        1 - Math.exp(-6 * clampedDelta)
      );
      floatGroupRef.current.scale.setScalar(scaleRef.current);
    }

    // C. Magical pulsing glow intensity & ground halo
    const pulse = 0.72 + Math.sin(t * 2.1 + phase) * 0.28;
    const glowFactor = activeBoost ? pulse * 1.45 : pulse;
    for (let i = 0; i < glowMaterialsRef.current.length; i += 1) {
      const mat = glowMaterialsRef.current[i];
      if (mat) {
        mat.emissiveIntensity = 0.45 + glowFactor * 0.65;
      }
    }
    if (haloRef.current) {
      const haloScale = (activeBoost ? 1.16 : 1.0) + Math.sin(t * 2.0 + phase) * 0.04;
      haloRef.current.scale.set(haloScale, haloScale, 1);
      haloRef.current.material.opacity = activeBoost ? 0.55 : 0.3;
    }

    // D. Rising floating particles around destination (reused InstancedMesh)
    const inst = particlesRef.current;
    if (inst) {
      const speedMult = activeBoost ? 1.45 : 1.0;
      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        const p = particleSeeds[i];
        const progress = ((t * p.speed * speedMult + p.offset) % 2.4) / 2.4;
        const py = 0.35 + progress * 3.1;
        const angle = p.angle + t * 0.35;
        const px = Math.cos(angle) * p.radius;
        const pz = Math.sin(angle) * p.radius;
        const s = p.size * Math.sin(progress * Math.PI) * (activeBoost ? 1.3 : 1.0);

        dummy.position.set(px, py, pz);
        dummy.scale.setScalar(Math.max(s, 0.001));
        dummy.rotation.set(t * 0.8, angle, 0);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }

    // E. Subtle slow rotation for floating symbol & halo ring (not main building)
    if (symbolRef.current) {
      symbolRef.current.rotation.y = t * 0.65 + phase;
      symbolRef.current.position.y = 3.1 + Math.sin(t * 2.0 + phase) * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.38 + phase;
    }

    // Lightweight proximity check without allocations
    if (playerStateRef?.current && typeof onHoverChange === 'function') {
      // Handled centrally in IslandScene or parent loop; kept zero-alloc here
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect?.(location.id);
  };

  return (
    <group position={location.position}>
      {/* Ground Magical Halo Ring */}
      <mesh
        ref={haloRef}
        position={[0, -0.2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[1.95, 2.55, 32]} />
        <meshBasicMaterial
          color={location.theme.glow}
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Main Animated Destination Structure */}
      <group
        ref={floatGroupRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {location.id === DESTINATION_IDS.BUSINESS_REGISTRATION && (
          <BusinessRegistrationMesh glowMaterialsRef={glowMaterialsRef} />
        )}
        {location.id === DESTINATION_IDS.DIGITAL_STOREFRONT && (
          <DigitalStorefrontMesh glowMaterialsRef={glowMaterialsRef} />
        )}
        {location.id === DESTINATION_IDS.NEARBY_DISCOVERY && (
          <NearbyDiscoveryMesh glowMaterialsRef={glowMaterialsRef} />
        )}
        {location.id === DESTINATION_IDS.GROUP_BUYING && (
          <GroupBuyingMesh glowMaterialsRef={glowMaterialsRef} />
        )}

        {/* Gently rotating decorative magic ring */}
        <mesh ref={ringRef} position={[0, 2.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.35, 0.04, 8, 32]} />
          <meshBasicMaterial
            color={location.theme.secondary}
            transparent
            opacity={activeBoost ? 0.85 : 0.45}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Floating, slowly rotating thematic symbol */}
        <group ref={symbolRef} position={[0, 3.1, 0]}>
          <DestinationSymbol id={location.id} />
        </group>

        {/* Always-visible compact shop nameplate; expands with portal prompt when near/hovered */}
        <Html
          position={[0, isNear || hovered ? 4.4 : 4.05, 0]}
          center
          distanceFactor={15}
          style={{ pointerEvents: 'auto' }}
        >
          <button
            type="button"
            onClick={() => onSelect?.(location.id)}
            className={`flex cursor-pointer flex-col items-center gap-1 whitespace-nowrap rounded-xl border text-center shadow-2xl backdrop-blur-md transition hover:scale-105 ${
              isNear || hovered
                ? 'border-white/25 bg-slate-950/92 px-3.5 py-2'
                : 'border-white/15 bg-slate-950/75 px-2.5 py-1'
            }`}
          >
            <span className="text-xs font-bold tracking-wide text-white">
              {isNear || hovered ? location.label : location.shortLabel}
            </span>
            {(isNear || hovered) && (
              <span
                className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${location.theme.badgeClass}`}
              >
                Walk in or Press E
              </span>
            )}
          </button>
        </Html>
      </group>

      {/* Pooled Rising Magical Particles */}
      <instancedMesh ref={particlesRef} args={[null, null, PARTICLE_COUNT]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={location.theme.particle}
          transparent
          opacity={activeBoost ? 0.92 : 0.68}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}
