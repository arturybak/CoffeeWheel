import { useState } from "react"

import { flavorTree, type FlavorNode } from "@/data/flavorWheel"

export interface WheelStateReturn {
  activePath: FlavorNode[]
  currentItems: FlavorNode[]
  drillIn: (node: FlavorNode) => void
  navigateBack: (index: number) => void
  isLeaf: (node: FlavorNode) => boolean
  canGoBack: boolean
}

export function useWheelState(): WheelStateReturn {
  const [activePath, setActivePath] = useState<FlavorNode[]>([])

  const currentItems =
    activePath.length === 0 ? flavorTree : (activePath[activePath.length - 1].children ?? [])

  const drillIn = (node: FlavorNode) => {
    if (node.children && node.children.length > 0) {
      setActivePath((prev) => [...prev, node])
    }
  }

  const navigateBack = (index: number) => {
    setActivePath((prev) => prev.slice(0, index + 1))
  }

  const isLeaf = (node: FlavorNode) => !node.children || node.children.length === 0

  return {
    activePath,
    currentItems,
    drillIn,
    navigateBack,
    isLeaf,
    canGoBack: activePath.length > 0,
  }
}
