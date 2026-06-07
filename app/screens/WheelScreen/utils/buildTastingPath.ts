import type { FlavorNode } from "@/data/flavorWheel"

export interface TastingPath {
  nodes: FlavorNode[]
  labels: string[]
  summary: string
}

export function buildTastingPath(
  activePath: FlavorNode[],
  currentSelection: FlavorNode,
): TastingPath {
  const nodes = [...activePath, currentSelection]
  const labels = nodes.map((n) => n.label)
  return { nodes, labels, summary: labels.join(" · ") }
}
