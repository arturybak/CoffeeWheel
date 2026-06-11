import { useCallback, useState } from "react"

import { flavorTree, type FlavorNode } from "@/data/flavorWheel"

export interface WheelStateReturn {
  activePath: FlavorNode[]
  currentItems: FlavorNode[]
  drillIn: (node: FlavorNode) => void
  navigateBack: (index: number) => void
  popPathLevel: () => void
  resetToRoot: () => void
  isLeaf: (node: FlavorNode) => boolean
}

export function useWheelState(): WheelStateReturn {
  const [activePath, setActivePath] = useState<FlavorNode[]>([])

  // Path nodes are only pushed via drillIn when they have children.
  const currentItems =
    activePath.length === 0 ? flavorTree : activePath[activePath.length - 1].children!

  const drillIn = useCallback((node: FlavorNode) => {
    if (node.children && node.children.length > 0) {
      setActivePath((prev) => [...prev, node])
    }
  }, [])

  const navigateBack = useCallback((index: number) => {
    setActivePath((prev) => prev.slice(0, index + 1))
  }, [])

  const popPathLevel = useCallback(() => {
    setActivePath((prev) => (prev.length <= 1 ? [] : prev.slice(0, -1)))
  }, [])

  const resetToRoot = useCallback(() => {
    setActivePath([])
  }, [])

  const isLeaf = useCallback((node: FlavorNode) => !node.children || node.children.length === 0, [])

  return { activePath, currentItems, drillIn, navigateBack, popPathLevel, resetToRoot, isLeaf }
}
