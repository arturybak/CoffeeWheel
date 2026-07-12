import { describe, expect, it } from "@jest/globals"

import type { FlavorNode } from "@/data/flavorWheel"

import { buildTastingPath } from "./buildTastingPath"

const node = (id: string, label: string): FlavorNode => ({
  id,
  label,
  color: "#000000",
})

describe("buildTastingPath", () => {
  it("combines drilled path and current selection labels", () => {
    const result = buildTastingPath(
      [node("fruity", "Fruity"), node("berry", "Berry")],
      node("blackberry", "Blackberry"),
    )
    expect(result.labels).toEqual(["Fruity", "Berry", "Blackberry"])
    expect(result.summary).toBe("Fruity · Berry · Blackberry")
  })

  it("works at root with only a selection", () => {
    const result = buildTastingPath([], node("fruity", "Fruity"))
    expect(result.summary).toBe("Fruity")
  })
})
