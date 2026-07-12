import { load, save } from "@/utils/storage"

import type { Tasting } from "./types"

const DEFAULT_KEY = "tastings"

export interface TastingStorage {
  load(): Tasting[]
  save(tastings: Tasting[]): void
}

export function createMemoryStorage(initial: Tasting[] = []): TastingStorage {
  let data = [...initial]
  return {
    load: () => [...data],
    save: (tastings) => {
      data = [...tastings]
    },
  }
}

export function createMmkvStorage(key = DEFAULT_KEY): TastingStorage {
  return {
    load: () => load<Tasting[]>(key) ?? [],
    save: (tastings) => {
      save(key, tastings)
    },
  }
}
