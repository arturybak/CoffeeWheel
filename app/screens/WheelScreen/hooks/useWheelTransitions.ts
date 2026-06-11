import { useCallback } from "react"
import { type SharedValue, useSharedValue } from "react-native-reanimated"

import type { FlavorNode } from "@/data/flavorWheel"
import { haptic } from "@/utils/haptics"

import { WHEEL_LEVEL_SCALE } from "../constants/motion"
import { runWheelEnter, runWheelExit } from "../utils/wheelMotion"

interface UseWheelTransitionsParams {
  drillIn: (node: FlavorNode) => void
  navigateBack: (index: number) => void
  popPathLevel: () => void
  resetToRoot: () => void
  rotation: SharedValue<number>
  resetActiveSegment: () => void
}

export interface WheelTransitions {
  wheelOpacity: SharedValue<number>
  wheelScale: SharedValue<number>
  requestDrillIn: (node: FlavorNode) => void
  requestNavigateBack: (index: number) => void
  requestPopPathLevel: () => void
  requestResetToRoot: (options?: { haptic?: boolean }) => void
}

export function useWheelTransitions({
  drillIn,
  navigateBack,
  popPathLevel,
  resetToRoot,
  rotation,
  resetActiveSegment,
}: UseWheelTransitionsParams): WheelTransitions {
  const wheelOpacity = useSharedValue(1)
  const wheelScale = useSharedValue(1)

  const transition = useCallback(
    (
      scales: (typeof WHEEL_LEVEL_SCALE)[keyof typeof WHEEL_LEVEL_SCALE],
      onMidpoint: () => void,
      hapticFn?: () => void,
    ) => {
      runWheelExit(wheelOpacity, wheelScale, scales.exit, () => {
        onMidpoint()
        rotation.set(0)
        resetActiveSegment()
        hapticFn?.()
        runWheelEnter(wheelOpacity, wheelScale, scales.enter)
      })
    },
    [wheelOpacity, wheelScale, rotation, resetActiveSegment],
  )

  const requestDrillIn = useCallback(
    (node: FlavorNode) => transition(WHEEL_LEVEL_SCALE.drill, () => drillIn(node), haptic.drill),
    [transition, drillIn],
  )

  const requestNavigateBack = useCallback(
    (index: number) => transition(WHEEL_LEVEL_SCALE.back, () => navigateBack(index), haptic.back),
    [transition, navigateBack],
  )

  const requestPopPathLevel = useCallback(
    () => transition(WHEEL_LEVEL_SCALE.back, popPathLevel, haptic.back),
    [transition, popPathLevel],
  )

  const requestResetToRoot = useCallback(
    (options?: { haptic?: boolean }) =>
      transition(
        WHEEL_LEVEL_SCALE.back,
        resetToRoot,
        options?.haptic !== false ? haptic.back : undefined,
      ),
    [transition, resetToRoot],
  )

  return {
    wheelOpacity,
    wheelScale,
    requestDrillIn,
    requestNavigateBack,
    requestPopPathLevel,
    requestResetToRoot,
  }
}
