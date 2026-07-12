import { describe, expect, it } from "@jest/globals"

import type { FlavorNode } from "@/data/flavorWheel"

import { createMemoryStorage } from "./storage"
import { createTastingStore } from "./store"

const node = (id: string, label: string): FlavorNode => ({
  id,
  label,
  color: "#e04b30",
})

describe("tasting store", () => {
  it("persists a tasting and exposes latestTasting + savePulse", () => {
    const storage = createMemoryStorage()
    const store = createTastingStore(storage)

    const action = store.saveFromWheel([], node("fruity", "Fruity"), 0)

    expect(action).toBe("none")
    expect(store.getSnapshot().tastings).toHaveLength(1)
    expect(store.getSnapshot().latestTasting?.path.summary).toBe("Fruity")
    expect(store.getSnapshot().savePulse).toBe(1)
    expect(storage.load()).toHaveLength(1)
  })

  it("returns resetToRoot when saving from a drilled path", () => {
    const store = createTastingStore(createMemoryStorage())

    const action = store.saveFromWheel([node("fruity", "Fruity")], node("berry", "Berry"), 2)

    expect(action).toBe("resetToRoot")
    expect(store.getSnapshot().latestTasting?.path.summary).toBe("Fruity · Berry")
  })

  it("returns snapToOrigin when saving a non-zero root selection", () => {
    const store = createTastingStore(createMemoryStorage())

    const action = store.saveFromWheel([], node("sour", "Sour/Acidic"), 3)

    expect(action).toBe("snapToOrigin")
  })

  it("updates latestTasting and savePulse on subsequent saves", () => {
    const store = createTastingStore(createMemoryStorage())

    store.saveFromWheel([], node("fruity", "Fruity"), 0)
    store.saveFromWheel([node("fruity", "Fruity")], node("berry", "Berry"), 0)

    expect(store.getSnapshot().tastings).toHaveLength(2)
    expect(store.getSnapshot().latestTasting?.path.summary).toBe("Fruity · Berry")
    expect(store.getSnapshot().savePulse).toBe(2)
  })

  it("reloads tastings from storage on create", () => {
    const existing = [
      {
        id: "1",
        path: {
          nodes: [node("fruity", "Fruity")],
          labels: ["Fruity"],
          summary: "Fruity",
        },
        savedAt: 1,
      },
    ]
    const store = createTastingStore(createMemoryStorage(existing))

    expect(store.getSnapshot().latestTasting?.path.summary).toBe("Fruity")
  })
})
