import type { FlavorNode } from "@/data/flavorWheel"

export function buildPathGradientColors(path: FlavorNode[], emptyTrackColor: string) {
  if (path.length === 0) return [emptyTrackColor, emptyTrackColor]
  if (path.length === 1) return [path[0].color, path[0].color]
  return path.map((n) => n.color)
}
