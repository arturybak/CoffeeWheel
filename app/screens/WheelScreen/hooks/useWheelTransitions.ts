import { useCallback } from "react"
import { type SharedValue, useSharedValue, withTiming } from "react-native-reanimated"

import type { FlavorNode } from "@/data/flavorWheel"
import { haptic } from "@/utils/haptics"

import { WHEEL_LEVEL_SCALE, MOTION } from "../constants/motion"
import { runWheelEnter, runWheelExit } from "../utils/wheelMotion"

interface UseWheelTransitionsParams {
  drillIn: (node: FlavorNode) => void
  navigateBack: (index: number) => void
  popPathLevel: () => void
  resetToRoot: () => void
  pathDepth: number
  rotation: SharedValue<number>
  settledIndex: SharedValue<number>
}

export interface WheelTransitions {
  wheelOpacity: SharedValue<number>
  wheelScale: SharedValue<number>
  chromeOpacity: SharedValue<number>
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
  pathDepth,
  rotation,
  settledIndex,
}: UseWheelTransitionsParams): WheelTransitions {
  const wheelOpacity = useSharedValue(1)
  const wheelScale = useSharedValue(1)
  const chromeOpacity = useSharedValue(1)

  const transition = useCallback(
    (
      scales: (typeof WHEEL_LEVEL_SCALE)[keyof typeof WHEEL_LEVEL_SCALE],
      fadeChrome: boolean,
      onMidpoint: () => void,
      hapticFn?: () => void,
    ) => {
      if (fadeChrome) chromeOpacity.set(withTiming(0, { duration: MOTION.wheelOutMs }))
      else chromeOpacity.set(1)
      runWheelExit(wheelOpacity, wheelScale, scales.exit, () => {
        onMidpoint()
        rotation.set(0)
        settledIndex.set(0)
        hapticFn?.()
        requestAnimationFrame(() => {
          runWheelEnter(wheelOpacity, wheelScale, scales.enter)
          chromeOpacity.set(withTiming(1, { duration: MOTION.wheelInMs }))
        })
      })
    },
    [chromeOpacity, wheelOpacity, wheelScale, rotation, settledIndex],
  )

  const requestDrillIn = useCallback(
    (node: FlavorNode) =>
      transition(WHEEL_LEVEL_SCALE.drill, pathDepth === 0, () => drillIn(node), haptic.drill),
    [transition, drillIn, pathDepth],
  )

  const requestNavigateBack = useCallback(
    (index: number) =>
      transition(WHEEL_LEVEL_SCALE.back, false, () => navigateBack(index), haptic.back),
    [transition, navigateBack],
  )

  const requestPopPathLevel = useCallback(
    () => transition(WHEEL_LEVEL_SCALE.back, pathDepth <= 1, popPathLevel, haptic.back),
    [transition, pathDepth, popPathLevel],
  )

  const requestResetToRoot = useCallback(
    (options?: { haptic?: boolean }) =>
      transition(
        WHEEL_LEVEL_SCALE.back,
        true,
        resetToRoot,
        options?.haptic !== false ? haptic.back : undefined,
      ),
    [transition, resetToRoot],
  )

  return {
    wheelOpacity,
    wheelScale,
    chromeOpacity,
    requestDrillIn,
    requestNavigateBack,
    requestPopPathLevel,
    requestResetToRoot,
  }
}
