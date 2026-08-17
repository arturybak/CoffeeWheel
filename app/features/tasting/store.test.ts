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
  it("adds a path to the Cup without creating a Tasting", () => {
    const storage = createMemoryStorage()
    const store = createTastingStore(storage)

    const action = store.addToCup([], node("fruity", "Fruity"), 0)

    expect(action).toBe("none")
    expect(store.getSnapshot().cup?.paths).toHaveLength(1)
    expect(store.getSnapshot().cup?.paths[0]?.summary).toBe("Fruity")
    expect(store.getSnapshot().tastings).toHaveLength(0)
    expect(store.getSnapshot().savePulse).toBe(1)
    expect(storage.load().cup?.paths).toHaveLength(1)
  })

  it("returns resetToRoot when adding from a drilled path", () => {
    const store = createTastingStore(createMemoryStorage())

    const action = store.addToCup([node("fruity", "Fruity")], node("berry", "Berry"), 2)

    expect(action).toBe("resetToRoot")
    expect(store.getSnapshot().cup?.paths[0]?.summary).toBe("Fruity · Berry")
  })

  it("returns snapToOrigin when adding a non-zero root selection", () => {
    const store = createTastingStore(createMemoryStorage())

    const action = store.addToCup([], node("sour", "Sour/Acidic"), 3)

    expect(action).toBe("snapToOrigin")
  })

  it("allows duplicate paths in the Cup", () => {
    const store = createTastingStore(createMemoryStorage())

    store.addToCup([], node("fruity", "Fruity"), 0)
    store.addToCup([], node("fruity", "Fruity"), 0)

    expect(store.getSnapshot().cup?.paths).toHaveLength(2)
  })

  it("refuses a sixth note when the Cup already has five", () => {
    const store = createTastingStore(createMemoryStorage())

    for (let i = 0; i < 5; i++) {
      store.addToCup([], node(`n${i}`, `Note ${i}`), 0)
    }
    const pulse = store.getSnapshot().savePulse
    const action = store.addToCup([], node("extra", "Extra"), 0)

    expect(action).toBe("full")
    expect(store.getSnapshot().cup?.paths).toHaveLength(5)
    expect(store.getSnapshot().savePulse).toBe(pulse)
  })

  it("removes a path from the Cup by index", () => {
    const store = createTastingStore(createMemoryStorage())

    store.addToCup([], node("fruity", "Fruity"), 0)
    store.addToCup([], node("sour", "Sour/Acidic"), 0)
    store.removeFromCup(0)

    expect(store.getSnapshot().cup?.paths.map((p) => p.summary)).toEqual(["Sour/Acidic"])
  })

  it("clears the Cup when the last path is removed", () => {
    const storage = createMemoryStorage()
    const store = createTastingStore(storage)

    store.addToCup([], node("fruity", "Fruity"), 0)
    store.removeFromCup(0)

    expect(store.getSnapshot().cup).toBeNull()
    expect(storage.load().cup).toBeNull()
  })

  it("persists Cup across a new store instance", () => {
    const storage = createMemoryStorage()
    const first = createTastingStore(storage)
    first.addToCup([], node("fruity", "Fruity"), 0)

    const second = createTastingStore(storage)

    expect(second.getSnapshot().cup?.paths[0]?.summary).toBe("Fruity")
  })

  it("commits Cup into one Tasting with all paths and clears Cup", () => {
    const storage = createMemoryStorage()
    const store = createTastingStore(storage)

    store.addToCup([], node("fruity", "Fruity"), 0)
    store.addToCup([node("fruity", "Fruity")], node("berry", "Berry"), 0)
    const committed = store.commitCup()

    expect(committed).toBe(true)
    expect(store.getSnapshot().cup).toBeNull()
    expect(store.getSnapshot().tastings).toHaveLength(1)
    expect(store.getSnapshot().tastings[0]?.paths.map((p) => p.summary)).toEqual([
      "Fruity",
      "Fruity · Berry",
    ])
    expect(store.getSnapshot().latestTasting?.paths).toHaveLength(2)
    expect(store.getSnapshot().savePulse).toBe(3)
    expect(storage.load().tastings).toHaveLength(1)
    expect(storage.load().cup).toBeNull()
  })

  it("refuses to commit an empty Cup", () => {
    const store = createTastingStore(createMemoryStorage())

    expect(store.commitCup()).toBe(false)
    expect(store.getSnapshot().tastings).toHaveLength(0)
    expect(store.getSnapshot().savePulse).toBe(0)
  })

  it("discards Cup without writing a Tasting", () => {
    const storage = createMemoryStorage()
    const store = createTastingStore(storage)

    store.addToCup([], node("fruity", "Fruity"), 0)
    store.discardCup()

    expect(store.getSnapshot().cup).toBeNull()
    expect(store.getSnapshot().tastings).toHaveLength(0)
    expect(storage.load().cup).toBeNull()
  })

  it("deletes a Tasting and persists the removal", () => {
    const storage = createMemoryStorage()
    const store = createTastingStore(storage)

    store.addToCup([], node("fruity", "Fruity"), 0)
    store.commitCup()
    const id = store.getSnapshot().tastings[0]!.id
    store.deleteTasting(id)

    expect(store.getSnapshot().tastings).toHaveLength(0)
    expect(store.getSnapshot().latestTasting).toBeNull()
    expect(storage.load().tastings).toHaveLength(0)
  })

  it("tracks latestTasting as the last committed Tasting", () => {
    const store = createTastingStore(createMemoryStorage())

    store.addToCup([], node("fruity", "Fruity"), 0)
    store.commitCup()
    store.addToCup([], node("sour", "Sour/Acidic"), 0)
    store.commitCup()

    expect(store.getSnapshot().tastings).toHaveLength(2)
    expect(store.getSnapshot().latestTasting?.paths[0]?.summary).toBe("Sour/Acidic")
  })

  it("reloads tastings from storage on create", () => {
    const existing = {
      tastings: [
        {
          id: "1",
          paths: [
            {
              nodes: [node("fruity", "Fruity")],
              labels: ["Fruity"],
              summary: "Fruity",
            },
          ],
          savedAt: 1,
        },
      ],
      cup: null,
    }
    const store = createTastingStore(createMemoryStorage(existing))

    expect(store.getSnapshot().latestTasting?.paths[0]?.summary).toBe("Fruity")
  })
})
