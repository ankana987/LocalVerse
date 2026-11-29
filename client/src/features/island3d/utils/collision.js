import {
  BRIDGE_BOUNDS,
  DOCKS,
  ISLAND_BOUNDS,
  RIVER_BOUNDS,
  STATIC_COLLIDERS,
} from '../data/islandWorldConfig';

const PLAYER_RADIUS = 0.42;

/**
 * Checks whether (x, z) is on the walkable bridge or one of the wooden docks.
 */
export function isOnBridgeOrDock(x, z) {
  const onBridge =
    x >= BRIDGE_BOUNDS.minX &&
    x <= BRIDGE_BOUNDS.maxX &&
    z >= BRIDGE_BOUNDS.minZ &&
    z <= BRIDGE_BOUNDS.maxZ;

  if (onBridge) return true;

  for (let i = 0; i < DOCKS.length; i += 1) {
    const d = DOCKS[i];
    if (x >= d.minX && x <= d.maxX && z >= d.minZ && z <= d.maxZ) {
      return true;
    }
  }
  return false;
}

/**
 * Computes terrain floor height for smooth walking across grass, bridge, and docks.
 */
export function getWalkableHeight(x, z) {
  if (
    x >= BRIDGE_BOUNDS.minX &&
    x <= BRIDGE_BOUNDS.maxX &&
    z >= BRIDGE_BOUNDS.minZ &&
    z <= BRIDGE_BOUNDS.maxZ
  ) {
    return BRIDGE_BOUNDS.deckY;
  }
  for (let i = 0; i < DOCKS.length; i += 1) {
    const d = DOCKS[i];
    if (x >= d.minX && x <= d.maxX && z >= d.minZ && z <= d.maxZ) {
      return d.position[1];
    }
  }
  return 0;
}

/**
 * Returns true if (x, z) is blocked for on-foot walking.
 */
export function isBlockedForPlayer(x, z) {
  // Keep inside island edges
  if (
    x < ISLAND_BOUNDS.minX + PLAYER_RADIUS ||
    x > ISLAND_BOUNDS.maxX - PLAYER_RADIUS ||
    z < ISLAND_BOUNDS.minZ + PLAYER_RADIUS ||
    z > ISLAND_BOUNDS.maxZ - PLAYER_RADIUS
  ) {
    return true;
  }

  // Prevent walking into river water unless on bridge or dock
  const inRiver =
    x > RIVER_BOUNDS.minX - PLAYER_RADIUS &&
    x < RIVER_BOUNDS.maxX + PLAYER_RADIUS;

  if (inRiver && !isOnBridgeOrDock(x, z)) {
    return true;
  }

  // Check static colliders (buildings, trees, crystals)
  for (let i = 0; i < STATIC_COLLIDERS.length; i += 1) {
    const c = STATIC_COLLIDERS[i];
    if (
      Math.abs(x - c.x) < c.hx + PLAYER_RADIUS &&
      Math.abs(z - c.z) < c.hz + PLAYER_RADIUS
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Resolves sliding movement for the player so hitting a wall glides smoothly.
 */
export function resolvePlayerMove(curX, curZ, nextX, nextZ) {
  let finalX = curX;
  let finalZ = curZ;

  if (!isBlockedForPlayer(nextX, curZ)) {
    finalX = nextX;
  }
  if (!isBlockedForPlayer(finalX, nextZ)) {
    finalZ = nextZ;
  }

  return [finalX, getWalkableHeight(finalX, finalZ), finalZ];
}

/**
 * Clamps boat movement cleanly inside the navigable river channel (south of the footbridge).
 */
export function resolveBoatMove(nextX, nextZ) {
  const boatMarginX = 0.85;
  const boatMarginZ = 1.3;
  const minNavigableZ = BRIDGE_BOUNDS.maxZ + boatMarginZ;

  const clampedX = Math.max(
    RIVER_BOUNDS.minX + boatMarginX,
    Math.min(RIVER_BOUNDS.maxX - boatMarginX, nextX)
  );
  const clampedZ = Math.max(
    minNavigableZ,
    Math.min(RIVER_BOUNDS.maxZ - boatMarginZ, nextZ)
  );

  return [clampedX, clampedZ];
}

/**
 * Finds the nearest riverbank/dock disembark point when leaving the boat.
 */
export function getNearestDisembarkPoint(boatX, boatZ) {
  // Prefer a dock if close to the dock Z band
  if (Math.abs(boatZ - 1.5) < 3.6) {
    return boatX <= 0 ? DOCKS[0].disembarkPoint : DOCKS[1].disembarkPoint;
  }

  const bankX = boatX <= 0 ? RIVER_BOUNDS.minX - 1.1 : RIVER_BOUNDS.maxX + 1.1;
  const clampedZ = Math.max(
    ISLAND_BOUNDS.minZ + 1.5,
    Math.min(ISLAND_BOUNDS.maxZ - 1.5, boatZ)
  );

  if (!isBlockedForPlayer(bankX, clampedZ)) {
    return [bankX, getWalkableHeight(bankX, clampedZ), clampedZ];
  }

  // Fallback to West dock if bank spot has a tree/crystal
  return DOCKS[0].disembarkPoint;
}
