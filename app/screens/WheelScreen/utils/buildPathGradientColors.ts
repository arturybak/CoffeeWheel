import type { FlavorNode } from "@/data/flavorWheel"
import type { TastingPath } from "@/features/tasting"

/**
 * Nodes to render in the last-tasting gradient track: the single path's full
 * depth, or each multi-path's tip color (skipping empty paths) in order.
 */
export function nodesForLastTastingTrack(paths: TastingPath[]): FlavorNode[] {
  if (paths.length === 1) return paths[0].nodes

  return paths.flatMap((path) => {
    const tip = path.nodes.at(-1)
    return tip ? [tip] : []
  })
}

export function buildPathGradientColors(
  path: FlavorNode[],
  emptyTrackColor: string,
): [string, string, ...string[]] {
  if (path.length === 0) return [emptyTrackColor, emptyTrackColor]
  if (path.length === 1) return [path[0].color, path[0].color]

  const [first, second, ...rest] = path.map((n) => n.color)
  return [first, second, ...rest]
}
