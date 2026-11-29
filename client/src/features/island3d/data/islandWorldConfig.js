/**
 * World geometry, river bounds, docks, scenery placements, and static collision boxes
 * for the LocalVerse 3D voxel island.
 */

export const ISLAND_BOUNDS = {
  minX: -16.8,
  maxX: 16.8,
  minZ: -16.8,
  maxZ: 16.8,
};

// Central river channel running North (-Z) to South (+Z)
export const RIVER_BOUNDS = {
  minX: -3.2,
  maxX: 3.2,
  minZ: -17.2,
  maxZ: 17.2,
  waterY: -0.28,
};

// North wooden bridge allowing crossing on foot even without the boat
export const BRIDGE_BOUNDS = {
  minX: -3.6,
  maxX: 3.6,
  minZ: -13.6,
  maxZ: -10.8,
  deckY: 0.22,
};

// Piers on both riverbanks for boarding / disembarking the boat
export const DOCKS = [
  {
    id: 'west-dock',
    position: [-3.9, 0.15, 1.5],
    disembarkPoint: [-4.6, 0.0, 1.5],
    minX: -5.0,
    maxX: -2.6,
    minZ: 0.2,
    maxZ: 2.8,
  },
  {
    id: 'east-dock',
    position: [3.9, 0.15, 1.5],
    disembarkPoint: [4.6, 0.0, 1.5],
    minX: 2.6,
    maxX: 5.0,
    minZ: 0.2,
    maxZ: 2.8,
  },
];

export const INITIAL_PLAYER_POSITION = [-6.2, 0, 1.5];
export const INITIAL_BOAT_POSITION = [-1.7, RIVER_BOUNDS.waterY + 0.08, 1.5];

export const TREE_POSITIONS = [
  { pos: [-14.5, 0, -13.5], scale: 1.1, foliage: '#34d399' },
  { pos: [-15.0, 0, -1.0], scale: 0.95, foliage: '#2dd4bf' },
  { pos: [-14.2, 0, 13.5], scale: 1.15, foliage: '#10b981' },
  { pos: [-6.0, 0, -14.5], scale: 1.0, foliage: '#a78bfa' },
  { pos: [-5.8, 0, 14.2], scale: 1.05, foliage: '#34d399' },
  { pos: [6.0, 0, -14.5], scale: 1.05, foliage: '#38bdf8' },
  { pos: [14.5, 0, -13.5], scale: 1.1, foliage: '#2dd4bf' },
  { pos: [15.0, 0, 0.5], scale: 0.95, foliage: '#a78bfa' },
  { pos: [14.2, 0, 13.8], scale: 1.15, foliage: '#34d399' },
  { pos: [6.2, 0, 14.4], scale: 1.0, foliage: '#f472b6' },
];

export const LANTERN_POSITIONS = [
  [-5.2, 0, -4.5],
  [-5.2, 0, 4.8],
  [5.2, 0, -4.5],
  [5.2, 0, 4.8],
  [-7.5, 0, -10.5],
  [7.5, 0, -10.5],
  [-4.8, 0, 2.9],
  [4.8, 0, 2.9],
];

export const CRYSTAL_CLUSTERS = [
  { pos: [-13.8, 0, -3.5], color: '#34d399', scale: 0.85 },
  { pos: [-13.5, 0, 11.2], color: '#c084fc', scale: 0.95 },
  { pos: [13.8, 0, -3.0], color: '#22d3ee', scale: 0.9 },
  { pos: [13.5, 0, 11.4], color: '#fbbf24', scale: 0.9 },
  { pos: [-4.6, 0, -9.2], color: '#67e8f9', scale: 0.7 },
  { pos: [4.6, 0, -9.2], color: '#a78bfa', scale: 0.7 },
  { pos: [-4.6, 0, 11.5], color: '#34d399', scale: 0.75 },
  { pos: [4.6, 0, 11.5], color: '#f472b6', scale: 0.75 },
];

export const MAGICAL_PLANTS = [
  { pos: [-7.8, 0, -2.5], color: '#34d399' },
  { pos: [-12.5, 0, 2.2], color: '#4ade80' },
  { pos: [-8.2, 0, 12.8], color: '#c084fc' },
  { pos: [7.8, 0, -2.2], color: '#2dd4bf' },
  { pos: [12.5, 0, 2.6], color: '#38bdf8' },
  { pos: [8.4, 0, 12.6], color: '#f472b6' },
  { pos: [-15.2, 0, -8.5], color: '#34d399' },
  { pos: [15.2, 0, -8.5], color: '#2dd4bf' },
];

/**
 * Static AABB collision boxes (half-extents around center X/Z) for player walking.
 * Keeps buildings, trees, and crystal clusters solid without heavy physics engines.
 */
export const STATIC_COLLIDERS = [
  // Destination structure cores (smaller than visual footprint so player can approach comfortably)
  { x: -10.5, z: -7.5, hx: 1.55, hz: 1.55 },
  { x: -10.5, z: 7.5, hx: 1.55, hz: 1.55 },
  { x: 10.5, z: -7.5, hx: 1.55, hz: 1.55 },
  { x: 10.5, z: 7.5, hx: 1.55, hz: 1.55 },
  // Trees
  ...TREE_POSITIONS.map((t) => ({ x: t.pos[0], z: t.pos[2], hx: 0.75, hz: 0.75 })),
  // Crystal clusters
  ...CRYSTAL_CLUSTERS.map((c) => ({ x: c.pos[0], z: c.pos[2], hx: 0.65, hz: 0.65 })),
];
