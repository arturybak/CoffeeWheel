import { useCallback, useSyncExternalStore } from "react"

import type { FlavorNode } from "@/data/flavorWheel"

import { createMmkvStorage } from "./storage"
import { createTastingStore, type TastingStore } from "./store"
import type { PostSaveAction } from "./types"

const defaultStore = createTastingStore(createMmkvStorage())

export function useTasting(store: TastingStore = defaultStore) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)

  const saveFromWheel = useCallback(
    (activePath: FlavorNode[], selection: FlavorNode, selectionIndex: number): PostSaveAction =>
      store.saveFromWheel(activePath, selection, selectionIndex),
    [store],
  )

  return {
    tastings: snapshot.tastings,
    latestTasting: snapshot.latestTasting,
    savePulse: snapshot.savePulse,
    saveFromWheel,
  }
}
