import {
  BONUS_PLATFORM_CHANCE,
  CRUMBLING_PLATFORM_CHANCE,
  EMPTY_PLATFORM_SKIP_CHANCE,
  MOVING_PLATFORM_CHANCE,
  PLATFORM_VERTICAL_GAP_MAX,
  TURRET_CHANCE,
} from "./constants"

/**
 * Climb height (world px above the run start) at which the ramp reaches its
 * full strength. Below this the climb eases in linearly from the start values.
 * The start values equal the original flat constants, so the opening climb is
 * unchanged.
 */
export const DIFFICULTY_RAMP_CLIMB = 12_000

/** Extra upper bound on the vertical gap between platforms at full ramp (px). */
export const RAMP_GAP_MAX_EXTRA = 20
/** Crumbling platform chance at full ramp. */
export const RAMP_CRUMBLING_CHANCE = 0.16
/** Moving platform chance at full ramp. */
export const RAMP_MOVING_CHANCE = 0.14
/** Empty-slot chance at full ramp. */
export const RAMP_EMPTY_SKIP_CHANCE = 0.14
/** Wall turret chance at full ramp. */
export const RAMP_TURRET_CHANCE = 0.1

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/** 0 at the run start, 1 at DIFFICULTY_RAMP_CLIMB and above. */
export function difficultyAt(climb: number): number {
  if (!Number.isFinite(climb) || climb <= 0) return 0
  return Math.min(1, climb / DIFFICULTY_RAMP_CLIMB)
}

export interface PlatformKindChances {
  bonus: number
  crumbling: number
  moving: number
  empty: number
  normal: number
}

/**
 * Chances for the next platform slot. Bonus stays fixed; crumbling, moving
 * and empty slots rise with the ramp and come out of the normal share, so the
 * five values always sum to 1.
 */
export function platformKindChances(t: number): PlatformKindChances {
  const bonus = BONUS_PLATFORM_CHANCE
  const crumbling = lerp(CRUMBLING_PLATFORM_CHANCE, RAMP_CRUMBLING_CHANCE, t)
  const moving = lerp(MOVING_PLATFORM_CHANCE, RAMP_MOVING_CHANCE, t)
  const empty = lerp(EMPTY_PLATFORM_SKIP_CHANCE, RAMP_EMPTY_SKIP_CHANCE, t)
  const normal = 1 - bonus - crumbling - moving - empty
  return { bonus, crumbling, moving, empty, normal }
}

/** Upper bound of the random vertical gap between platform slots. */
export function verticalGapMax(t: number): number {
  return PLATFORM_VERTICAL_GAP_MAX + RAMP_GAP_MAX_EXTRA * t
}

/** Chance that a turret spawns at a turret slot. */
export function turretChanceAt(t: number): number {
  return lerp(TURRET_CHANCE, RAMP_TURRET_CHANCE, t)
}
