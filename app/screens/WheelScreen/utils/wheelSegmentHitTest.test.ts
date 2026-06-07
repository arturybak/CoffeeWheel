import {
  activeIndexFromRotation,
  nearestSnapRotation,
  rotationToSelectSegment,
  segmentIndexAtPoint,
  shortestSegmentDelta,
} from "./wheelSegmentHitTest"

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

describe("rotationToSelectSegment", () => {
  it("returns null when the segment is already selected", () => {
    expect(rotationToSelectSegment(0, 0, 8)).toBeNull()
  })

  it("rotates by the shortest path to the target segment", () => {
    const n = 8
    const segAngle = (2 * Math.PI) / n
    expect(rotationToSelectSegment(0, 1, n)).toBe(-segAngle)
    expect(rotationToSelectSegment(0, 7, n)).toBe(segAngle)
  })
})
