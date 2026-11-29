import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Smooth third-person orbit camera that follows the player/boat without locking rotation.
 */
export function IslandCamera({ playerStateRef }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const lastTargetRef = useRef(new THREE.Vector3(-6.2, 1.0, 1.5));
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const deltaMove = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    const p = playerStateRef.current;
    if (!controls || !p) return;

    const clampedDelta = Math.min(delta, 0.1);
    const followFactor = 1 - Math.exp(-7 * clampedDelta);

    desiredTarget.set(p.position[0], p.position[1] + 1.0, p.position[2]);
    deltaMove.copy(desiredTarget).sub(lastTargetRef.current).multiplyScalar(followFactor);

    controls.target.add(deltaMove);
    camera.position.add(deltaMove);
    lastTargetRef.current.add(deltaMove);

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      minDistance={8}
      maxDistance={38}
      minPolarAngle={0.28}
      maxPolarAngle={Math.PI / 2 - 0.08}
      target={[-6.2, 1.0, 1.5]}
    />
  );
}
