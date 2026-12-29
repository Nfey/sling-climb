import { describe, expect, it } from "vitest"
import {
  BONUS_PLATFORM_CHANCE,
  CRUMBLING_PLATFORM_CHANCE,
  EMPTY_PLATFORM_SKIP_CHANCE,
  MOVING_PLATFORM_CHANCE,
  NORMAL_PLATFORM_CHANCE,
  PLATFORM_VERTICAL_GAP_MAX,
  TURRET_CHANCE,
} from "./constants"
import {
  DIFFICULTY_RAMP_CLIMB,
  RAMP_GAP_MAX_EXTRA,
  RAMP_TURRET_CHANCE,
  difficultyAt,
  platformKindChances,
  turretChanceAt,
  verticalGapMax,
} from "./difficulty"

describe("difficultyAt", () => {
  it("is 0 at and below the run start, and for bad input", () => {
    expect(difficultyAt(0)).toBe(0)
    expect(difficultyAt(-500)).toBe(0)
    expect(difficultyAt(Number.NaN)).toBe(0)
  })

  it("rises linearly and caps at 1", () => {
    expect(difficultyAt(DIFFICULTY_RAMP_CLIMB / 2)).toBeCloseTo(0.5)
    expect(difficultyAt(DIFFICULTY_RAMP_CLIMB)).toBe(1)
    expect(difficultyAt(DIFFICULTY_RAMP_CLIMB * 5)).toBe(1)
  })
})

describe("platformKindChances", () => {
  it("matches the original flat constants at the run start", () => {
    const c = platformKindChances(0)
    expect(c.bonus).toBeCloseTo(BONUS_PLATFORM_CHANCE)
    expect(c.crumbling).toBeCloseTo(CRUMBLING_PLATFORM_CHANCE)
    expect(c.moving).toBeCloseTo(MOVING_PLATFORM_CHANCE)
    expect(c.empty).toBeCloseTo(EMPTY_PLATFORM_SKIP_CHANCE)
    expect(c.normal).toBeCloseTo(NORMAL_PLATFORM_CHANCE)
  })

  it("always sums to 1 and never goes negative", () => {
    for (let i = 0; i <= 20; i++) {
      const c = platformKindChances(i / 20)
      const sum = c.bonus + c.crumbling + c.moving + c.empty + c.normal
      expect(sum).toBeCloseTo(1)
      for (const v of Object.values(c)) expect(v).toBeGreaterThanOrEqual(0)
    }
  })

  it("makes crumbling and moving platforms more common as it ramps", () => {
    const start = platformKindChances(0)
    const end = platformKindChances(1)
    expect(end.crumbling).toBeGreaterThan(start.crumbling)
    expect(end.moving).toBeGreaterThan(start.moving)
    expect(end.normal).toBeLessThan(start.normal)
  })
})

describe("verticalGapMax and turretChanceAt", () => {
  it("start unchanged and grow by the ramp amounts", () => {
    expect(verticalGapMax(0)).toBe(PLATFORM_VERTICAL_GAP_MAX)
    expect(verticalGapMax(1)).toBe(PLATFORM_VERTICAL_GAP_MAX + RAMP_GAP_MAX_EXTRA)
    expect(turretChanceAt(0)).toBeCloseTo(TURRET_CHANCE)
    expect(turretChanceAt(1)).toBeCloseTo(RAMP_TURRET_CHANCE)
  })
})
