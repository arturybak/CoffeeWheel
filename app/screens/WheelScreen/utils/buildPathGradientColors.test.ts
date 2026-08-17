import type { FlavorNode } from "@/data/flavorWheel"
import type { TastingPath } from "@/features/tasting"
import { colors } from "@/theme/colors"

import { buildPathGradientColors, nodesForLastTastingTrack } from "./buildPathGradientColors"

const node = (id: string, color: string): FlavorNode => ({
  id,
  label: id,
  color,
})

const path = (...nodes: FlavorNode[]): TastingPath => ({
  nodes,
  labels: nodes.map((n) => n.label),
  summary: nodes.map((n) => n.label).join(" · "),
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
        [node("fruity", "#e04b30"), node("berry", "#d11f41"), node("blackberry", "#301314")],
        colors.pathTrack,
      ),
    ).toEqual(["#e04b30", "#d11f41", "#301314"])
  })
})

describe("nodesForLastTastingTrack", () => {
  const fruity = node("fruity", "#e04b30")
  const berry = node("berry", "#d11f41")
  const blackberry = node("blackberry", "#301314")
  const floral = node("floral", "#c9a0dc")
  const citrus = node("citrus", "#f4a300")

  it("returns the full path for a single path", () => {
    expect(nodesForLastTastingTrack([path(fruity, berry, blackberry)])).toEqual([
      fruity,
      berry,
      blackberry,
    ])
  })

  it("returns each path's tip, in order, for multiple paths", () => {
    expect(
      nodesForLastTastingTrack([path(fruity, berry, blackberry), path(floral), path(citrus)]),
    ).toEqual([blackberry, floral, citrus])
  })

  it("skips empty paths", () => {
    expect(nodesForLastTastingTrack([path(fruity), path(), path(citrus)])).toEqual([fruity, citrus])
  })

  it("returns an empty array when there are no paths", () => {
    expect(nodesForLastTastingTrack([])).toEqual([])
  })
})
