import { useCallback, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ISLAND_LOCATIONS } from '../data/islandLocations';
import {
  INITIAL_BOAT_POSITION,
  INITIAL_PLAYER_POSITION,
} from '../data/islandWorldConfig';
import { getNearestDisembarkPoint } from '../utils/collision';
import { useKeyboardControls } from '../hooks/useKeyboardControls';
import { GalaxySky } from './GalaxySky';
import { SkyBirds } from './SkyBirds';
import { VoxelIsland } from './VoxelIsland';
import { MagicalWater } from './MagicalWater';
import { FloatingOrbs } from './FloatingOrbs';
import { FeatureDestination } from './FeatureDestination';
import { PlayerController } from './PlayerController';
import { BoatController } from './BoatController';
import { IslandCamera } from './IslandCamera';

/**
 * Interactive 3D voxel-style marketplace island powered by React Three Fiber.
 * Emits onSelectLocation(locationId) / onFeatureSelect(locationId) for parent integration.
 */
export function IslandScene({
  locations = ISLAND_LOCATIONS,
  activeLocationId = null,
  onSelectLocation,
  onFeatureSelect,
}) {
  const playerStateRef = useRef({
    position: [...INITIAL_PLAYER_POSITION],
    rotationY: 0,
    isInBoat: false,
  });

  const boatStateRef = useRef({
    position: [...INITIAL_BOAT_POSITION],
    rotationY: 0,
  });

  const [nearLocationId, setNearLocationId] = useState(null);
  const [nearBoat, setNearBoat] = useState(false);
  const [isInBoat, setIsInBoat] = useState(false);

  const handleSelect = useCallback(
    (locationId) => {
      if (!locationId) return;
      onSelectLocation?.(locationId);
      onFeatureSelect?.(locationId);
    },
    [onSelectLocation, onFeatureSelect]
  );

  const handleInteract = useCallback(() => {
    if (nearLocationId) {
      handleSelect(nearLocationId);
    }
  }, [nearLocationId, handleSelect]);

  const handleToggleBoat = useCallback(() => {
    const pState = playerStateRef.current;
    const bState = boatStateRef.current;

    if (pState.isInBoat) {
      const [dx, dy, dz] = getNearestDisembarkPoint(
        bState.position[0],
        bState.position[2]
      );
      pState.isInBoat = false;
      pState.position[0] = dx;
      pState.position[1] = dy;
      pState.position[2] = dz;
      setIsInBoat(false);
    } else if (nearBoat) {
      pState.isInBoat = true;
      setIsInBoat(true);
    }
  }, [nearBoat]);

  const keysRef = useKeyboardControls({
    onInteract: handleInteract,
    onToggleBoat: handleToggleBoat,
  });

  const nearLocation = locations.find((loc) => loc.id === nearLocationId) || null;

  return (
    <div className="relative h-[calc(100vh-78px)] min-h-[540px] w-full overflow-hidden bg-slate-950 select-none">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-14, 10.5, 13.5], fov: 46, near: 0.2, far: 260 }}
      >
        {/* Soft atmospheric purple/blue lighting balanced for gameplay clarity */}
        <fog attach="fog" args={['#111633', 48, 138]} />
        <hemisphereLight args={['#a5b4fc', '#1e293b', 0.95]} />
        <ambientLight intensity={0.38} color="#c4b5fd" />

        {/* Warm morning-galaxy key directional light */}
        <directionalLight
          position={[24, 28, -16]}
          intensity={1.55}
          color="#fde68a"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={1}
          shadow-camera-far={85}
          shadow-camera-left={-24}
          shadow-camera-right={24}
          shadow-camera-top={24}
          shadow-camera-bottom={-24}
        />

        {/* Subtle cool cyan/purple fill from opposite side */}
        <directionalLight position={[-20, 14, 20]} intensity={0.55} color="#7dd3fc" />

        {/* Galaxy Morning Sky, Twinkling Stars, Nebula Clouds & Birds */}
        <GalaxySky />
        <SkyBirds />

        {/* Voxel Island Terrain, Trees, Lanterns, Crystals & Plants */}
        <VoxelIsland />

        {/* Animated Turquoise River, Waterfall & Sparkles */}
        <MagicalWater />

        {/* Decorative Floating Magical Orbs */}
        <FloatingOrbs />

        {/* Four Distinct Animated Marketplace Feature Destinations */}
        {locations.map((loc, idx) => (
          <FeatureDestination
            key={loc.id}
            location={loc}
            index={idx}
            playerStateRef={playerStateRef}
            isNear={nearLocationId === loc.id}
            isSelected={activeLocationId === loc.id}
            onSelect={handleSelect}
          />
        ))}

        {/* Boat & Player Character Controllers */}
        <BoatController
          playerStateRef={playerStateRef}
          boatStateRef={boatStateRef}
          keysRef={keysRef}
        />
        <PlayerController
          playerStateRef={playerStateRef}
          boatStateRef={boatStateRef}
          keysRef={keysRef}
          locations={locations}
          onNearLocationChange={setNearLocationId}
          onEnterLocation={handleSelect}
          onNearBoatChange={setNearBoat}
        />

        {/* Smooth Third-Person Orbit Camera */}
        <IslandCamera playerStateRef={playerStateRef} />
      </Canvas>

      {/* Compact Controls Hint */}
      <div className="pointer-events-none absolute top-4 left-4 rounded-xl border border-white/10 bg-slate-950/75 px-3.5 py-2.5 text-xs text-slate-200 shadow-lg backdrop-blur-md">
        <p className="font-semibold text-emerald-300">Explore LocalVerse</p>
        <p className="mt-1 text-[11px] text-slate-300">
          <span className="font-medium text-white">WASD / Arrows</span> Move &bull;{' '}
          <span className="font-medium text-white">Shift</span> Sprint &bull;{' '}
          <span className="font-medium text-white">Drag</span> Rotate &bull;{' '}
          <span className="font-medium text-white">Scroll</span> Zoom
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400">
          <span className="font-medium text-slate-200">Walk in / Click / E</span> Enter Shop Portal &bull;{' '}
          <span className="font-medium text-slate-200">F</span> Board / Exit Boat
        </p>
      </div>

      {/* Contextual Boat / Proximity Action Banner */}
      {(nearBoat || isInBoat || nearLocation) && (
        <div className="pointer-events-none absolute top-4 right-4 flex flex-col items-end gap-2">
          {(nearBoat || isInBoat) && (
            <button
              type="button"
              onClick={handleToggleBoat}
              className="pointer-events-auto cursor-pointer rounded-xl border border-cyan-400/35 bg-slate-950/80 px-3.5 py-2 text-xs font-medium text-cyan-200 shadow-lg backdrop-blur-md transition hover:bg-slate-900"
            >
              {isInBoat ? 'Sailing Boat — Press F to Disembark' : 'Near Boat — Press F to Board'}
            </button>
          )}
          {nearLocation && (
            <button
              type="button"
              onClick={handleInteract}
              className={`pointer-events-auto cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition hover:scale-105 ${nearLocation.theme.badgeClass} bg-slate-950/85`}
            >
              {nearLocation.label} — Press E to Explore
            </button>
          )}
        </div>
      )}

      {/* Accessible 2D Fallback Navigation Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-4">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-2xl border border-white/15 bg-slate-950/80 p-2.5 shadow-xl backdrop-blur-md">
          <span className="px-2 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Destinations:
          </span>
          {locations.map((loc) => {
            const isActive = loc.id === activeLocationId || loc.id === nearLocationId;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleSelect(loc.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800/90 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {loc.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
