const TAU = 2 * Math.PI

function segmentAngle(segmentCount: number): number {
  "worklet"
  return TAU / segmentCount
}

/** Segment index at the 3 o'clock selection point for a given rotation. */
export function activeIndexFromRotation(rotation: number, segmentCount: number): number {
  "worklet"

  if (segmentCount === 0) return 0
  const raw = Math.round(-rotation / segmentAngle(segmentCount))
  return ((raw % segmentCount) + segmentCount) % segmentCount
}

/** Shortest signed step between two segment indices on a circular wheel. */
export function shortestSegmentDelta(
  fromIndex: number,
  toIndex: number,
  segmentCount: number,
): number {
  "worklet"

  let delta = toIndex - fromIndex
  if (delta > segmentCount / 2) delta -= segmentCount
  if (delta < -segmentCount / 2) delta += segmentCount
  return delta
}

/** Segment index shown in a picker slot offset from center (-1, 0, +1, …). */
export function itemIndexForPickerSlot(
  slotDist: number,
  rotation: number,
  segmentCount: number,
): number {
  "worklet"

  if (segmentCount === 0) return 0
  const center = activeIndexFromRotation(rotation, segmentCount)
  const raw = center + slotDist
  return ((raw % segmentCount) + segmentCount) % segmentCount
}

/** Signed picker-row offset for a segment label (-n/2 .. n/2). */
export function segmentRowOffset(index: number, rotation: number, segmentCount: number): number {
  "worklet"

  if (segmentCount === 0) return 0

  let dist = index + rotation / segmentAngle(segmentCount)
  while (dist > segmentCount / 2) dist -= segmentCount
  while (dist < -segmentCount / 2) dist += segmentCount
  return dist
}

/** Nearest snapped rotation (used after pan release and when segment count changes). */
export function nearestSnapRotation(rotation: number, segmentCount: number): number {
  "worklet"

  if (segmentCount === 0) return rotation
  const segAngle = segmentAngle(segmentCount)
  return Math.round(rotation / segAngle) * segAngle
}

/** Snapped rotation that brings `targetIndex` to 3 o'clock, or null when empty. */
export function rotationToSelectSegment(
  rotation: number,
  targetIndex: number,
  segmentCount: number,
): number | null {
  "worklet"

  if (segmentCount === 0) return null

  const snapped = nearestSnapRotation(rotation, segmentCount)
  const delta = shortestSegmentDelta(
    activeIndexFromRotation(snapped, segmentCount),
    targetIndex,
    segmentCount,
  )
  if (delta === 0) return snapped
  return snapped - delta * segmentAngle(segmentCount)
}

/** Segment index under a canvas-space point, or null if outside the annulus. */
export function segmentIndexAtPoint(
  x: number,
  y: number,
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  rotation: number,
  segmentCount: number,
): number | null {
  "worklet"

  if (segmentCount === 0) return null

  const dx = x - cx
  const dy = y - cy
  const dist = Math.hypot(dx, dy)
  if (dist < innerR || dist > outerR) return null

  const segAngle = segmentAngle(segmentCount)
  let angle = Math.atan2(dy, dx) - rotation
  angle %= TAU
  if (angle < 0) angle += TAU

  return Math.round(angle / segAngle) % segmentCount
}

function wrapSegmentIndex(index: number, segmentCount: number): number {
  "worklet"
  if (segmentCount === 0) return 0
  return ((index % segmentCount) + segmentCount) % segmentCount
}

export function colorAtSegmentIndex(colors: string[], index: number): string {
  "worklet"
  if (colors.length === 0) return "#000000"
  return colors[wrapSegmentIndex(index, colors.length)]
}

export function leafAtSegmentIndex(isLeaf: boolean[], index: number): boolean {
  "worklet"
  if (isLeaf.length === 0) return true
  return isLeaf[wrapSegmentIndex(index, isLeaf.length)]
}
