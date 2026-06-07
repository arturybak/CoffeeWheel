import { getDepthLabelTx } from "./getDepthLabel"

describe("getDepthLabelTx", () => {
  it("returns broad at root", () => {
    expect(getDepthLabelTx(0, false)).toBe("wheelScreen:depthBroad")
  })

  it("returns narrowing at mid depth", () => {
    expect(getDepthLabelTx(2, false)).toBe("wheelScreen:depthNarrowing")
  })

  it("returns specific on a leaf", () => {
    expect(getDepthLabelTx(3, true)).toBe("wheelScreen:depthSpecific")
  })
})
