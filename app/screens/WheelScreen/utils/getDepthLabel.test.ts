import { getDepthLabel } from "./getDepthLabel"

describe("getDepthLabel", () => {
  it("returns Broad at root", () => {
    expect(getDepthLabel(0, false)).toBe("Broad")
  })

  it("returns Narrowing at mid depth", () => {
    expect(getDepthLabel(2, false)).toBe("Narrowing")
  })

  it("returns Specific at leaf", () => {
    expect(getDepthLabel(3, true)).toBe("Specific")
  })
})
