import { load, save } from "@/utils/storage"

import type { Cup, Tasting } from "./types"

const DEFAULT_KEY = "tastingState"

export interface TastingPersistedState {
  tastings: Tasting[]
  cup: Cup | null
}

export interface TastingStorage {
  load(): TastingPersistedState
  save(state: TastingPersistedState): void
}

const emptyState = (): TastingPersistedState => ({ tastings: [], cup: null })

export function createMemoryStorage(initial: TastingPersistedState = emptyState()): TastingStorage {
  let data: TastingPersistedState = {
    tastings: [...initial.tastings],
    cup: initial.cup ? { paths: [...initial.cup.paths] } : null,
  }
  return {
    load: () => ({
      tastings: [...data.tastings],
      cup: data.cup ? { paths: [...data.cup.paths] } : null,
    }),
    save: (state) => {
      data = {
        tastings: [...state.tastings],
        cup: state.cup ? { paths: [...state.cup.paths] } : null,
      }
    },
  }
}

export function createMmkvStorage(key = DEFAULT_KEY): TastingStorage {
  return {
    load: () => load<TastingPersistedState>(key) ?? emptyState(),
    save: (state) => {
      save(key, state)
    },
  }
}
