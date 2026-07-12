import type { FlavorNode } from "@/data/flavorWheel"

import { buildTastingPath } from "./buildTastingPath"
import type { TastingStorage } from "./storage"
import type { PostSaveAction, Tasting } from "./types"

export interface TastingSnapshot {
  tastings: Tasting[]
  latestTasting: Tasting | null
  savePulse: number
}

export interface TastingStore {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => TastingSnapshot
  saveFromWheel: (
    activePath: FlavorNode[],
    selection: FlavorNode,
    selectionIndex: number,
  ) => PostSaveAction
}

export function createTastingStore(storage: TastingStorage): TastingStore {
  let tastings = storage.load()
  let savePulse = 0
  let snapshot: TastingSnapshot = makeSnapshot(tastings, savePulse)
  const listeners = new Set<() => void>()

  const emit = () => {
    snapshot = makeSnapshot(tastings, savePulse)
    listeners.forEach((listener) => listener())
  }

  return {
    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    getSnapshot() {
      return snapshot
    },
    saveFromWheel(activePath, selection, selectionIndex) {
      const path = buildTastingPath(activePath, selection)
      const tasting: Tasting = {
        id: `${Date.now()}`,
        path,
        savedAt: Date.now(),
      }
      tastings = [...tastings, tasting]
      savePulse += 1
      storage.save(tastings)
      emit()

      if (activePath.length > 0) return "resetToRoot"
      if (selectionIndex !== 0) return "snapToOrigin"
      return "none"
    },
  }
}

function makeSnapshot(tastings: Tasting[], savePulse: number): TastingSnapshot {
  return {
    tastings,
    latestTasting: tastings.at(-1) ?? null,
    savePulse,
  }
}
