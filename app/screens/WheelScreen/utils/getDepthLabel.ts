export function getDepthLabel(pathDepth: number, isLeaf: boolean) {
  if (isLeaf) return "Specific"
  if (pathDepth <= 1) return "Broad"
  return "Narrowing"
}
