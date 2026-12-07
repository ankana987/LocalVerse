import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { resolvePlayerMove } from '../utils/collision';

/**
 * Voxel explorer character with camera-relative WASD/Arrow movement,
 * collision sliding, walk-cycle animations, and proximity detection.
 */
export function PlayerController({
  playerStateRef,
  boatStateRef,
  keysRef,
  locations,
  onNearLocationChange,
  onEnterLocation,
  onNearBoatChange,
}) {
  const groupRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();

  const { camera } = useThree();
  const camForward = useMemo(() => new THREE.Vector3(), []);
  const camRight = useMemo(() => new THREE.Vector3(), []);
  const moveDir = useMemo(() => new THREE.Vector3(), []);

  const lastNearLocRef = useRef(null);
  const lastEnteredLocRef = useRef(null);
  const lastNearBoatRef = useRef(false);
  const walkPhaseRef = useRef(0);

  useFrame((_, delta) => {
    const state = playerStateRef.current;
    const keys = keysRef.current;
    const group = groupRef.current;
    if (!state || !keys || !group) return;

    const dt = Math.min(delta, 0.1);

    if (state.isInBoat) {
      // Sit neatly inside the boat
      const bPos = boatStateRef.current.position;
      state.position[0] = bPos[0];
      state.position[1] = bPos[1] + 0.34;
      state.position[2] = bPos[2];
      state.rotationY = boatStateRef.current.rotationY;

      group.position.set(state.position[0], state.position[1], state.position[2]);
      group.rotation.y = state.rotationY;

      if (leftArmRef.current) leftArmRef.current.rotation.x = -0.35;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -0.35;
      if (leftLegRef.current) leftLegRef.current.rotation.x = -1.1;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -1.1;

      if (lastNearLocRef.current !== null) {
        lastNearLocRef.current = null;
        onNearLocationChange(null);
      }
      if (!lastNearBoatRef.current) {
        lastNearBoatRef.current = true;
        onNearBoatChange(true);
      }
      return;
    }

    // Camera-relative horizontal movement
    camera.getWorldDirection(camForward);
    camForward.y = 0;
    if (camForward.lengthSq() > 0.0001) {
      camForward.normalize();
    } else {
      camForward.set(0, 0, -1);
    }
    camRight.set(-camForward.z, 0, camForward.x);

    moveDir.set(0, 0, 0);
    if (keys.forward) moveDir.add(camForward);
    if (keys.backward) moveDir.sub(camForward);
    if (keys.right) moveDir.add(camRight);
    if (keys.left) moveDir.sub(camRight);

    const isMoving = moveDir.lengthSq() > 0.001;
    if (isMoving) {
      moveDir.normalize();
      const speed = keys.sprint ? 8.2 : 5.8;
      const nextX = state.position[0] + moveDir.x * speed * dt;
      const nextZ = state.position[2] + moveDir.z * speed * dt;

      const [resolvedX, resolvedY, resolvedZ] = resolvePlayerMove(
        state.position[0],
        state.position[2],
        nextX,
        nextZ
      );
      state.position[0] = resolvedX;
      state.position[1] = resolvedY;
      state.position[2] = resolvedZ;

      const targetYaw = Math.atan2(moveDir.x, moveDir.z);
      let diff = targetYaw - state.rotationY;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      state.rotationY += diff * Math.min(1, 12 * dt);

      walkPhaseRef.current += dt * (keys.sprint ? 13 : 9.5);
      const swing = Math.sin(walkPhaseRef.current) * 0.65;
      if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
      if (leftLegRef.current) leftLegRef.current.rotation.x = -swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = swing;
    } else {
      if (leftArmRef.current) leftArmRef.current.rotation.x *= 0.82;
      if (rightArmRef.current) rightArmRef.current.rotation.x *= 0.82;
      if (leftLegRef.current) leftLegRef.current.rotation.x *= 0.82;
      if (rightLegRef.current) rightLegRef.current.rotation.x *= 0.82;
    }

    group.position.set(state.position[0], state.position[1], state.position[2]);
    group.rotation.y = state.rotationY;

    // Proximity check to 4 feature destinations (approach + walk-in portal entry)
    let closestId = null;
    let closestDistSq = Infinity;
    let enteredId = null;
    for (let i = 0; i < locations.length; i += 1) {
      const loc = locations[i];
      const dx = state.position[0] - loc.position[0];
      const dz = state.position[2] - loc.position[2];
      const dSq = dx * dx + dz * dz;
      const r = loc.interactRadius || 4.2;
      const enterR = loc.enterRadius || 2.85;
      if (dSq <= enterR * enterR) {
        enteredId = loc.id;
      }
      if (dSq <= r * r && dSq < closestDistSq) {
        closestDistSq = dSq;
        closestId = loc.id;
      }
    }

    if (closestId !== lastNearLocRef.current) {
      lastNearLocRef.current = closestId;
      onNearLocationChange(closestId);
    }

    if (enteredId !== lastEnteredLocRef.current) {
      lastEnteredLocRef.current = enteredId;
      if (enteredId) {
        onEnterLocation?.(enteredId);
      }
    }

    // Proximity check to boat for boarding
    const bPos = boatStateRef.current.position;
    const bdx = state.position[0] - bPos[0];
    const bdz = state.position[2] - bPos[2];
    const nearBoat = bdx * bdx + bdz * bdz <= 3.6 * 3.6;
    if (nearBoat !== lastNearBoatRef.current) {
      lastNearBoatRef.current = nearBoat;
      onNearBoatChange(nearBoat);
    }
  });

  return (
    <group ref={groupRef} position={playerStateRef.current.position}>
      {/* Legs */}
      <group ref={leftLegRef} position={[-0.14, 0.38, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <boxGeometry args={[0.18, 0.36, 0.18]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.14, 0.38, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <boxGeometry args={[0.18, 0.36, 0.18]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
      </group>

      {/* Torso */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <boxGeometry args={[0.46, 0.5, 0.3]} />
        <meshStandardMaterial color="#10b981" roughness={0.65} />
      </mesh>

      {/* Adventurer backpack */}
      <mesh position={[0, 0.64, -0.21]} castShadow>
        <boxGeometry args={[0.32, 0.38, 0.14]} />
        <meshStandardMaterial color="#92400e" roughness={0.85} />
      </mesh>

      {/* Arms */}
      <group ref={leftArmRef} position={[-0.31, 0.78, 0]}>
        <mesh position={[0, -0.16, 0]} castShadow>
          <boxGeometry args={[0.15, 0.38, 0.15]} />
          <meshStandardMaterial color="#34d399" />
        </mesh>
      </group>
      <group ref={rightArmRef} position={[0.31, 0.78, 0]}>
        <mesh position={[0, -0.16, 0]} castShadow>
          <boxGeometry args={[0.15, 0.38, 0.15]} />
          <meshStandardMaterial color="#34d399" />
        </mesh>
      </group>

      {/* Head */}
      <mesh position={[0, 1.08, 0]} castShadow>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <meshStandardMaterial color="#fde68a" roughness={0.65} />
      </mesh>
      {/* Explorer visor / eyes */}
      <mesh position={[0, 1.1, 0.215]}>
        <boxGeometry args={[0.28, 0.1, 0.04]} />
        <meshStandardMaterial color="#0f172a" emissive="#22d3ee" emissiveIntensity={0.45} />
      </mesh>
      {/* Cozy cap */}
      <mesh position={[0, 1.32, 0]} castShadow>
        <boxGeometry args={[0.46, 0.14, 0.46]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#6d28d9" emissiveIntensity={0.25} />
      </mesh>
    </group>
  );
}
