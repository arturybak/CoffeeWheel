import { useCallback, useSyncExternalStore } from "react"

import type { FlavorNode } from "@/data/flavorWheel"

import { createMmkvStorage } from "./storage"
import { createTastingStore, type TastingStore } from "./store"
import type { PostAddAction } from "./types"

const defaultStore = createTastingStore(createMmkvStorage())

export function useTasting(store: TastingStore = defaultStore) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)

  const addToCup = useCallback(
    (activePath: FlavorNode[], selection: FlavorNode, selectionIndex: number): PostAddAction =>
      store.addToCup(activePath, selection, selectionIndex),
    [store],
  )

  const removeFromCup = useCallback((index: number) => store.removeFromCup(index), [store])

  const commitCup = useCallback(() => store.commitCup(), [store])

  const discardCup = useCallback(() => store.discardCup(), [store])

  const deleteTasting = useCallback((id: string) => store.deleteTasting(id), [store])

  return {
    tastings: snapshot.tastings,
    cup: snapshot.cup,
    latestTasting: snapshot.latestTasting,
    savePulse: snapshot.savePulse,
    addToCup,
    removeFromCup,
    commitCup,
    discardCup,
    deleteTasting,
  }
}
