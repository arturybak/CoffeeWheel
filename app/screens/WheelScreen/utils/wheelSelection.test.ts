import { isSelectionBlocked } from "./wheelSelection"

describe("isSelectionBlocked", () => {
  it("blocks while dragging", () => {
    expect(isSelectionBlocked(true, 0, 0)).toBe(true)
  })

  it("blocks when live index differs from committed", () => {
    expect(isSelectionBlocked(false, 2, 0)).toBe(true)
  })

  it("allows interaction when idle and indices match", () => {
    expect(isSelectionBlocked(false, 1, 1)).toBe(false)
  })
})
