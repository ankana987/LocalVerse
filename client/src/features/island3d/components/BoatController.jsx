import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RIVER_BOUNDS } from '../data/islandWorldConfig';
import { resolveBoatMove } from '../utils/collision';

const WAKE_COUNT = 12;

/**
 * Interactive wooden voxel boat with gentle water bobbing, sailing physics,
 * and pooled water wake sparkles.
 */
export function BoatController({ playerStateRef, boatStateRef, keysRef }) {
  const boatRef = useRef();
  const wakeRef = useRef();
  const { camera } = useThree();

  const camForward = useMemo(() => new THREE.Vector3(), []);
  const camRight = useMemo(() => new THREE.Vector3(), []);
  const steerDir = useMemo(() => new THREE.Vector3(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const isSailingRef = useRef(false);

  useFrame((state, delta) => {
    const boat = boatRef.current;
    const bState = boatStateRef.current;
    const pState = playerStateRef.current;
    const keys = keysRef.current;
    if (!boat || !bState || !pState) return;

    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.1);
    let moving = false;

    if (pState.isInBoat && keys) {
      camera.getWorldDirection(camForward);
      camForward.y = 0;
      if (camForward.lengthSq() > 0.0001) camForward.normalize();
      else camForward.set(0, 0, -1);
      camRight.set(-camForward.z, 0, camForward.x);

      steerDir.set(0, 0, 0);
      if (keys.forward) steerDir.add(camForward);
      if (keys.backward) steerDir.sub(camForward);
      if (keys.right) steerDir.add(camRight);
      if (keys.left) steerDir.sub(camRight);

      if (steerDir.lengthSq() > 0.001) {
        moving = true;
        steerDir.normalize();
        const speed = keys.sprint ? 7.6 : 5.4;
        const nextX = bState.position[0] + steerDir.x * speed * dt;
        const nextZ = bState.position[2] + steerDir.z * speed * dt;
        const [resolvedX, resolvedZ] = resolveBoatMove(nextX, nextZ);

        bState.position[0] = resolvedX;
        bState.position[2] = resolvedZ;

        const targetYaw = Math.atan2(steerDir.x, steerDir.z);
        let diff = targetYaw - bState.rotationY;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        bState.rotationY += diff * Math.min(1, 8 * dt);
      }
    }

    isSailingRef.current = moving;

    // Gentle floating bob + subtle tilt when sailing
    const bob = Math.sin(t * 2.2) * 0.055;
    bState.position[1] = RIVER_BOUNDS.waterY + 0.08 + bob;

    boat.position.set(bState.position[0], bState.position[1], bState.position[2]);
    boat.rotation.y = bState.rotationY;
    boat.rotation.z = Math.sin(t * 1.8) * 0.035;
    boat.rotation.x = moving ? -0.05 : Math.cos(t * 1.5) * 0.025;

    // Pooled wake sparkles trailing behind boat
    const wake = wakeRef.current;
    if (wake) {
      const backX = -Math.sin(bState.rotationY);
      const backZ = -Math.cos(bState.rotationY);
      for (let i = 0; i < WAKE_COUNT; i += 1) {
        const phase = ((t * 1.4 + i / WAKE_COUNT) % 1.0);
        const dist = 0.9 + phase * 1.8;
        const spread = ((i % 2 === 0 ? 1 : -1) * 0.32) * (0.4 + phase);
        const sideX = -backZ * spread;
        const sideZ = backX * spread;

        dummy.position.set(
          bState.position[0] + backX * dist + sideX,
          RIVER_BOUNDS.waterY + 0.08,
          bState.position[2] + backZ * dist + sideZ
        );
        const scale = (moving ? 0.14 : 0.06) * (1 - phase);
        dummy.scale.setScalar(Math.max(scale, 0.001));
        dummy.updateMatrix();
        wake.setMatrixAt(i, dummy.matrix);
      }
      wake.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <group ref={boatRef} position={boatStateRef.current.position}>
        {/* Hull base */}
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.35, 0.28, 2.35]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
        {/* Side rails */}
        <mesh position={[-0.6, 0.3, 0]} castShadow>
          <boxGeometry args={[0.15, 0.22, 2.2]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
        <mesh position={[0.6, 0.3, 0]} castShadow>
          <boxGeometry args={[0.15, 0.22, 2.2]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
        {/* Bow & Stern benches */}
        <mesh position={[0, 0.28, -0.95]} castShadow>
          <boxGeometry args={[1.1, 0.22, 0.25]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
        <mesh position={[0, 0.28, 1.05]} castShadow>
          <boxGeometry args={[0.95, 0.24, 0.35]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
        {/* Warm bow lantern */}
        <mesh position={[0, 0.54, 1.08]}>
          <boxGeometry args={[0.2, 0.24, 0.2]} />
          <meshStandardMaterial
            color="#fef08a"
            emissive="#fbbf24"
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>

      {/* Water wake sparkles */}
      <instancedMesh ref={wakeRef} args={[null, null, WAKE_COUNT]}>
        <boxGeometry args={[1, 0.4, 1]} />
        <meshBasicMaterial
          color="#bae6fd"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}
