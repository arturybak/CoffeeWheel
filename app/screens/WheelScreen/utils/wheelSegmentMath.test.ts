import {
  activeIndexFromRotation,
  itemIndexForPickerSlot,
  nearestSnapRotation,
  rotationToSelectSegment,
  segmentIndexAtPoint,
  segmentRowOffset,
  shortestSegmentDelta,
} from "./wheelSegmentMath"

const CX = 0
const CY = 100
const INNER = 20
const OUTER = 100

describe("segmentIndexAtPoint", () => {
  it("returns null outside the annulus", () => {
    expect(segmentIndexAtPoint(0, CY, CX, CY, INNER, OUTER, 0, 8)).toBeNull()
    expect(segmentIndexAtPoint(OUTER + 10, CY, CX, CY, INNER, OUTER, 0, 8)).toBeNull()
  })

  it("maps 3 o'clock to segment 0 at zero rotation", () => {
    expect(segmentIndexAtPoint(OUTER - 10, CY, CX, CY, INNER, OUTER, 0, 8)).toBe(0)
  })

  it("accounts for wheel rotation", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    expect(segmentIndexAtPoint(OUTER - 10, CY, CX, CY, INNER, OUTER, -segAngle, n)).toBe(1)
  })
})

describe("shortestSegmentDelta", () => {
  it("picks the shorter direction around the wheel", () => {
    expect(shortestSegmentDelta(0, 7, 8)).toBe(-1)
    expect(shortestSegmentDelta(7, 0, 8)).toBe(1)
    expect(shortestSegmentDelta(2, 4, 8)).toBe(2)
  })
})

describe("activeIndexFromRotation", () => {
  it("matches the 3 o'clock selection index", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    expect(activeIndexFromRotation(0, n)).toBe(0)
    expect(activeIndexFromRotation(-segAngle, n)).toBe(1)
  })
})

describe("nearestSnapRotation", () => {
  it("snaps to the closest segment boundary", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    expect(nearestSnapRotation(segAngle * 0.4, n)).toBe(0)
    expect(nearestSnapRotation(segAngle * 0.6, n)).toBe(segAngle)
  })
})

describe("itemIndexForPickerSlot", () => {
  it("wraps adjacent slots around the wheel", () => {
    expect(itemIndexForPickerSlot(-1, 0, 8)).toBe(7)
    expect(itemIndexForPickerSlot(0, 0, 8)).toBe(0)
    expect(itemIndexForPickerSlot(1, 0, 8)).toBe(1)
  })

  it("tracks the active segment as rotation changes", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    const rotation = -segAngle

    expect(itemIndexForPickerSlot(0, rotation, n)).toBe(1)
    expect(itemIndexForPickerSlot(-1, rotation, n)).toBe(0)
    expect(itemIndexForPickerSlot(1, rotation, n)).toBe(2)
  })
})

describe("segmentRowOffset", () => {
  it("is zero for the selected segment at rest", () => {
    expect(segmentRowOffset(0, 0, 8)).toBe(0)
  })

  it("wraps across the first/last segment boundary", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    expect(segmentRowOffset(n - 1, -segAngle * 0.2, n)).toBeCloseTo(-1.2)
  })

  it("stays correct after many full rotations", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    const rotation = -segAngle * 50
    const selected = activeIndexFromRotation(rotation, n)
    expect(segmentRowOffset(selected, rotation, n)).toBeCloseTo(0)
  })
})

describe("nearestSnapRotation after many turns", () => {
  it("stays near the current rotation", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    const current = -segAngle * 7.4
    expect(nearestSnapRotation(current, n)).toBeCloseTo(-segAngle * 7)
  })
})

describe("rotationToSelectSegment", () => {
  it("returns snapped rotation when the segment is already selected", () => {
    expect(rotationToSelectSegment(0, 0, 8)).toBe(0)
  })

  it("corrects off-grid rotation when re-selecting the active segment", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    expect(rotationToSelectSegment(-segAngle * 5.3, 5, n)).toBeCloseTo(-segAngle * 5)
  })

  it("rotates by the shortest path to the target segment", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    expect(rotationToSelectSegment(0, 1, n)).toBe(-segAngle)
    expect(rotationToSelectSegment(0, 7, n)).toBe(segAngle)
  })

  it("stays aligned after many taps with mid-spring rotation drift", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    let rotation = 0

    for (let i = 0; i < 30; i++) {
      rotation += segAngle * 0.3
      const next = (activeIndexFromRotation(rotation, n) + 1) % n
      const target = rotationToSelectSegment(rotation, next, n)
      expect(target).not.toBeNull()
      rotation = target!
    }

    const selected = activeIndexFromRotation(rotation, n)
    expect(segmentRowOffset(selected, rotation, n)).toBeCloseTo(0)
  })
})
