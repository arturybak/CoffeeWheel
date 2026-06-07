import type { TxKeyPath } from "@/i18n"

export function getDepthLabelTx(pathDepth: number, isLeaf: boolean): TxKeyPath {
  if (isLeaf) return "wheelScreen:depthSpecific"
  if (pathDepth <= 1) return "wheelScreen:depthBroad"
  return "wheelScreen:depthNarrowing"
}
