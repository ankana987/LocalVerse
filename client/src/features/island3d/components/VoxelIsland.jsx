import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  BRIDGE_BOUNDS,
  CRYSTAL_CLUSTERS,
  DOCKS,
  LANTERN_POSITIONS,
  MAGICAL_PLANTS,
  TREE_POSITIONS,
} from '../data/islandWorldConfig';

// Stepped cobblestone path tiles linking the 4 destinations, bridge, and docks
const PATH_TILES = [
  // West main north-south avenue (x = -10.5 -> -6.5)
  [-10.5, -4.2], [-10.5, -2.8], [-10.5, -1.4], [-10.5, 0], [-10.5, 1.5], [-10.5, 3.0], [-10.5, 4.4],
  // West connector to dock (z = 1.5)
  [-9.0, 1.5], [-7.5, 1.5], [-6.0, 1.5], [-4.8, 1.5],
  // West connector to bridge (z = -12.2)
  [-10.5, -10.8], [-10.5, -12.2], [-9.0, -12.2], [-7.5, -12.2], [-6.0, -12.2], [-4.5, -12.2],
  // East main north-south avenue
  [10.5, -4.2], [10.5, -2.8], [10.5, -1.4], [10.5, 0], [10.5, 1.5], [10.5, 3.0], [10.5, 4.4],
  // East connector to dock (z = 1.5)
  [9.0, 1.5], [7.5, 1.5], [6.0, 1.5], [4.8, 1.5],
  // East connector to bridge (z = -12.2)
  [10.5, -10.8], [10.5, -12.2], [9.0, -12.2], [7.5, -12.2], [6.0, -12.2], [4.5, -12.2],
];

const UNDERSIDE_LAYERS = [
  { pos: [-10.2, -1.5, 0], size: [12.4, 1.8, 31], color: '#5c4033' },
  { pos: [10.2, -1.5, 0], size: [12.4, 1.8, 31], color: '#5c4033' },
  { pos: [0, -1.75, 0], size: [7.2, 1.3, 32.5], color: '#3b2d44' },
  { pos: [0, -3.1, 0], size: [26.5, 1.9, 25.5], color: '#374151' },
  { pos: [0, -4.6, 0], size: [17.5, 1.6, 17.5], color: '#1f2937' },
  { pos: [0, -5.8, 0], size: [9.5, 1.3, 9.5], color: '#111827' },
];

const UNDERSIDE_CRYSTALS = [
  { pos: [-8, -4.8, -6], color: '#34d399', scale: 1.1 },
  { pos: [8, -4.9, 6], color: '#a78bfa', scale: 1.2 },
  { pos: [-6, -5.6, 5], color: '#22d3ee', scale: 0.95 },
  { pos: [6, -5.5, -5], color: '#f472b6', scale: 1.0 },
  { pos: [0, -6.7, 0], color: '#38bdf8', scale: 1.35 },
];

function VoxelTree({ position, scale = 1, foliageColor = '#34d399' }) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 1.8, 0.55]} />
        <meshStandardMaterial color="#6b4423" roughness={0.9} />
      </mesh>
      {/* Lower voxel canopy */}
      <mesh position={[0, 2.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 1.1, 2.1]} />
        <meshStandardMaterial
          color={foliageColor}
          emissive={foliageColor}
          emissiveIntensity={0.12}
          roughness={0.75}
        />
      </mesh>
      {/* Upper voxel canopy */}
      <mesh position={[0, 3.05, 0]} castShadow>
        <boxGeometry args={[1.4, 0.95, 1.4]} />
        <meshStandardMaterial
          color={foliageColor}
          emissive={foliageColor}
          emissiveIntensity={0.18}
          roughness={0.7}
        />
      </mesh>
      {/* Top tuft */}
      <mesh position={[0, 3.7, 0]} castShadow>
        <boxGeometry args={[0.7, 0.45, 0.7]} />
        <meshStandardMaterial
          color={foliageColor}
          emissive={foliageColor}
          emissiveIntensity={0.22}
          roughness={0.65}
        />
      </mesh>
    </group>
  );
}

function PathwayLantern({ position }) {
  return (
    <group position={position}>
      {/* Wooden post */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <boxGeometry args={[0.18, 1.3, 0.18]} />
        <meshStandardMaterial color="#5c3a21" roughness={0.9} />
      </mesh>
      {/* Crossbar */}
      <mesh position={[0, 1.25, 0.14]}>
        <boxGeometry args={[0.14, 0.12, 0.36]} />
        <meshStandardMaterial color="#475569" roughness={0.7} />
      </mesh>
      {/* Glowing lantern core */}
      <mesh position={[0, 1.04, 0.25]}>
        <boxGeometry args={[0.26, 0.32, 0.26]} />
        <meshStandardMaterial
          color="#fef08a"
          emissive="#fbbf24"
          emissiveIntensity={1.6}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

function CrystalCluster({ position, color, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.48, 0]} rotation={[0.1, 0.3, -0.08]} castShadow>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.95}
          roughness={0.2}
          metalness={0.15}
        />
      </mesh>
      <mesh position={[0.32, 0.28, 0.18]} rotation={[-0.2, 0.5, 0.25]} castShadow>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[-0.28, 0.24, -0.15]} rotation={[0.22, -0.4, -0.22]} castShadow>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function MagicalPlant({ position, color }) {
  return (
    <group position={position}>
      {/* Glowing stem / base */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[0.22, 0.36, 0.22]} />
        <meshStandardMaterial color="#166534" emissive={color} emissiveIntensity={0.25} />
      </mesh>
      {/* Bioluminescent voxel leaves */}
      <mesh position={[0.2, 0.36, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.38, 0.1, 0.22]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.75} />
      </mesh>
      <mesh position={[-0.2, 0.36, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.38, 0.1, 0.22]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.75} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.24, 0.24, 0.24]} />
        <meshStandardMaterial color="#ecfdf5" emissive={color} emissiveIntensity={1.15} />
      </mesh>
    </group>
  );
}

export function VoxelIsland() {
  const crystalGroupRef = useRef();
  const pathTiles = useMemo(() => PATH_TILES, []);

  useFrame((state) => {
    if (crystalGroupRef.current) {
      const pulse = 0.85 + Math.sin(state.clock.elapsedTime * 1.6) * 0.15;
      crystalGroupRef.current.scale.y = pulse;
    }
  });

  return (
    <group>
      {/* West Bank Voxel Grass Slab */}
      <mesh position={[-10.2, -0.35, 0]} receiveShadow>
        <boxGeometry args={[14.0, 0.7, 34.4]} />
        <meshStandardMaterial color="#2f6f4e" roughness={0.85} />
      </mesh>
      {/* West Bank Grass Accent Strip */}
      <mesh position={[-10.2, -0.02, 0]} receiveShadow>
        <boxGeometry args={[13.6, 0.08, 33.8]} />
        <meshStandardMaterial color="#3c8a5e" roughness={0.85} />
      </mesh>

      {/* East Bank Voxel Grass Slab */}
      <mesh position={[10.2, -0.35, 0]} receiveShadow>
        <boxGeometry args={[14.0, 0.7, 34.4]} />
        <meshStandardMaterial color="#2f6f4e" roughness={0.85} />
      </mesh>
      <mesh position={[10.2, -0.02, 0]} receiveShadow>
        <boxGeometry args={[13.6, 0.08, 33.8]} />
        <meshStandardMaterial color="#3c8a5e" roughness={0.85} />
      </mesh>

      {/* Riverbed floor beneath water */}
      <mesh position={[0, -0.95, 0]} receiveShadow>
        <boxGeometry args={[6.6, 0.5, 34.6]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.9} />
      </mesh>

      {/* Riverbank stone edging */}
      <mesh position={[-3.35, -0.18, 0]} receiveShadow>
        <boxGeometry args={[0.45, 0.48, 34.4]} />
        <meshStandardMaterial color="#64748b" roughness={0.85} />
      </mesh>
      <mesh position={[3.35, -0.18, 0]} receiveShadow>
        <boxGeometry args={[0.45, 0.48, 34.4]} />
        <meshStandardMaterial color="#64748b" roughness={0.85} />
      </mesh>

      {/* Floating Island Tapered Underside */}
      {UNDERSIDE_LAYERS.map((layer, idx) => (
        <mesh key={idx} position={layer.pos} receiveShadow>
          <boxGeometry args={layer.size} />
          <meshStandardMaterial color={layer.color} roughness={0.95} />
        </mesh>
      ))}

      {/* Underside glowing crystals */}
      <group ref={crystalGroupRef}>
        {UNDERSIDE_CRYSTALS.map((c, idx) => (
          <mesh key={idx} position={c.pos} scale={c.scale} rotation={[Math.PI, 0.4 * idx, 0]}>
            <octahedronGeometry args={[0.75, 0]} />
            <meshStandardMaterial
              color={c.color}
              emissive={c.color}
              emissiveIntensity={1.1}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Cobblestone Pathways */}
      {pathTiles.map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.03, z]} receiveShadow>
          <boxGeometry args={[1.18, 0.08, 1.18]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#94a3b8' : '#cbd5e1'}
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* North Wooden Footbridge */}
      <group position={[0, 0, (BRIDGE_BOUNDS.minZ + BRIDGE_BOUNDS.maxZ) / 2]}>
        <mesh position={[0, BRIDGE_BOUNDS.deckY - 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 0.24, 2.7]} />
          <meshStandardMaterial color="#7c4a2d" roughness={0.85} />
        </mesh>
        {/* Bridge guard rails */}
        <mesh position={[0, 0.58, -1.25]} castShadow>
          <boxGeometry args={[7.4, 0.16, 0.16]} />
          <meshStandardMaterial color="#5c361e" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.58, 1.25]} castShadow>
          <boxGeometry args={[7.4, 0.16, 0.16]} />
          <meshStandardMaterial color="#5c361e" roughness={0.9} />
        </mesh>
        {[-3.2, 0, 3.2].map((px) => (
          <group key={px}>
            <mesh position={[px, 0.45, -1.25]} castShadow>
              <boxGeometry args={[0.24, 0.75, 0.24]} />
              <meshStandardMaterial color="#5c361e" />
            </mesh>
            <mesh position={[px, 0.45, 1.25]} castShadow>
              <boxGeometry args={[0.24, 0.75, 0.24]} />
              <meshStandardMaterial color="#5c361e" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Wooden Boat Docks (West & East Riverbanks) */}
      {DOCKS.map((dock) => (
        <group key={dock.id} position={dock.position}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.3, 0.24, 2.4]} />
            <meshStandardMaterial color="#854d27" roughness={0.85} />
          </mesh>
          {/* Dock corner posts with cyan beacon caps */}
          {[-0.95, 0.95].map((dz) => (
            <group key={dz} position={[dock.position[0] < 0 ? 0.95 : -0.95, 0.45, dz]}>
              <mesh castShadow>
                <boxGeometry args={[0.2, 0.8, 0.2]} />
                <meshStandardMaterial color="#5c361e" />
              </mesh>
              <mesh position={[0, 0.48, 0]}>
                <boxGeometry args={[0.24, 0.2, 0.24]} />
                <meshStandardMaterial
                  color="#a5f3fc"
                  emissive="#22d3ee"
                  emissiveIntensity={1.4}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Trees */}
      {TREE_POSITIONS.map((tree, idx) => (
        <VoxelTree
          key={idx}
          position={tree.pos}
          scale={tree.scale}
          foliageColor={tree.foliage}
        />
      ))}

      {/* Pathway Lanterns */}
      {LANTERN_POSITIONS.map((pos, idx) => (
        <PathwayLantern key={idx} position={pos} />
      ))}

      {/* Illuminated Crystals */}
      {CRYSTAL_CLUSTERS.map((c, idx) => (
        <CrystalCluster key={idx} position={c.pos} color={c.color} scale={c.scale} />
      ))}

      {/* Bioluminescent Magical Plants */}
      {MAGICAL_PLANTS.map((p, idx) => (
        <MagicalPlant key={idx} position={p.pos} color={p.color} />
      ))}
    </group>
  );
}
