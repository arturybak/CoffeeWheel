import type { FlavorNode } from "@/data/flavorWheel"
import { colors } from "@/theme/colors"

import { buildPathGradientColors } from "./buildPathGradientColors"

const node = (id: string, color: string): FlavorNode => ({
  id,
  label: id,
  color,
})

describe("buildPathGradientColors", () => {
  it("returns neutral track colors for empty path", () => {
    expect(buildPathGradientColors([], colors.pathTrack)).toEqual([
      colors.pathTrack,
      colors.pathTrack,
    ])
  })

  it("duplicates single color for LinearGradient minimum", () => {
    expect(buildPathGradientColors([node("fruity", "#e04b30")], colors.pathTrack)).toEqual([
      "#e04b30",
      "#e04b30",
    ])
  })

  it("returns each path color for multi-step paths", () => {
    expect(
      buildPathGradientColors(
        [
          node("fruity", "#e04b30"),
          node("berry", "#d11f41"),
          node("blackberry", "#301314"),
        ],
        colors.pathTrack,
      ),
    ).toEqual(["#e04b30", "#d11f41", "#301314"])
  })
})
