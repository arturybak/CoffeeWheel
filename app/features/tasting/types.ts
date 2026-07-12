import type { TastingPath } from "./buildTastingPath"

export interface Tasting {
  id: string
  path: TastingPath
  savedAt: number
}

export type PostSaveAction = "resetToRoot" | "snapToOrigin" | "none"
