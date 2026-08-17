import type { TastingPath } from "./buildTastingPath"

/** Hard cap on notes in the in-progress Cup. */
export const MAX_CUP_NOTES = 5

export interface Cup {
  paths: TastingPath[]
}

export interface Tasting {
  id: string
  paths: TastingPath[]
  savedAt: number
}

/** Wheel navigation after adding a note to the Cup. `"full"` = refused (at MAX_CUP_NOTES). */
export type PostAddAction = "resetToRoot" | "snapToOrigin" | "none" | "full"
