import type { FlavorNode } from "@/data/flavorWheel"

import { buildTastingPath } from "./buildTastingPath"
import type { TastingStorage } from "./storage"
import { MAX_CUP_NOTES, type Cup, type PostAddAction, type Tasting } from "./types"

export interface TastingSnapshot {
  tastings: Tasting[]
  cup: Cup | null
  latestTasting: Tasting | null
  savePulse: number
}

export interface TastingStore {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => TastingSnapshot
  addToCup: (
    activePath: FlavorNode[],
    selection: FlavorNode,
    selectionIndex: number,
  ) => PostAddAction
  removeFromCup: (index: number) => void
  commitCup: () => boolean
  discardCup: () => void
  deleteTasting: (id: string) => void
}

export function createTastingStore(storage: TastingStorage): TastingStore {
  let state = storage.load()
  let savePulse = 0
  let snapshot: TastingSnapshot = makeSnapshot(state.tastings, state.cup, savePulse)
  const listeners = new Set<() => void>()

  const persist = () => {
    storage.save(state)
  }

  const emit = () => {
    snapshot = makeSnapshot(state.tastings, state.cup, savePulse)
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
    addToCup(activePath, selection, selectionIndex) {
      const existing = state.cup?.paths ?? []
      if (existing.length >= MAX_CUP_NOTES) return "full"

      const path = buildTastingPath(activePath, selection)
      state = { ...state, cup: { paths: [...existing, path] } }
      savePulse += 1
      persist()
      emit()

      if (activePath.length > 0) return "resetToRoot"
      if (selectionIndex !== 0) return "snapToOrigin"
      return "none"
    },
    removeFromCup(index) {
      const paths = state.cup?.paths ?? []
      if (index < 0 || index >= paths.length) return
      const next = paths.filter((_, i) => i !== index)
      state = { ...state, cup: next.length > 0 ? { paths: next } : null }
      persist()
      emit()
    },
    commitCup() {
      const paths = state.cup?.paths ?? []
      if (paths.length === 0) return false

      const tasting: Tasting = {
        id: `${Date.now()}`,
        paths: [...paths],
        savedAt: Date.now(),
      }
      state = { tastings: [...state.tastings, tasting], cup: null }
      savePulse += 1
      persist()
      emit()
      return true
    },
    discardCup() {
      if (!state.cup) return
      state = { ...state, cup: null }
      persist()
      emit()
    },
    deleteTasting(id) {
      const next = state.tastings.filter((t) => t.id !== id)
      if (next.length === state.tastings.length) return
      state = { ...state, tastings: next }
      persist()
      emit()
    },
  }
}

function makeSnapshot(tastings: Tasting[], cup: Cup | null, savePulse: number): TastingSnapshot {
  return {
    tastings,
    cup,
    latestTasting: tastings.at(-1) ?? null,
    savePulse,
  }
}
