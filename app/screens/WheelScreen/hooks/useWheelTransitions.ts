import { useCallback, useEffect, useState } from "react"
import { type SharedValue, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import type { FlavorNode } from "@/data/flavorWheel"
import { haptic } from "@/utils/haptics"

import { MOTION } from "../constants/motion"

interface UseWheelTransitionsParams {
  drillIn: (node: FlavorNode) => void
  navigateBack: (index: number) => void
  rotation: SharedValue<number>
  resetActiveSegment: () => void
}

export interface WheelTransitions {
  wheelOpacity: SharedValue<number>
  wheelScale: SharedValue<number>
  requestDrillIn: (node: FlavorNode) => void
  requestNavigateBack: (index: number) => void
  playLeafAcknowledgement: () => void
}

export function useWheelTransitions({
  drillIn,
  navigateBack,
  rotation,
  resetActiveSegment,
}: UseWheelTransitionsParams): WheelTransitions {
  const wheelOpacity = useSharedValue(1)
  const wheelScale = useSharedValue(1)

  const [pendingDrillNode, setPendingDrillNode] = useState<FlavorNode | null>(null)
  const [pendingBackIdx, setPendingBackIdx] = useState<number | null>(null)

  const playEnterAnimation = useCallback(
    (initialScale: number) => {
      wheelScale.set(initialScale)
      wheelOpacity.set(withTiming(1, { duration: MOTION.transitionInMs }))
      wheelScale.set(withSpring(1, MOTION.spring))
    },
    [wheelOpacity, wheelScale],
  )

  const applyDrillIn = useCallback(() => {
    if (pendingDrillNode) drillIn(pendingDrillNode)
    setPendingDrillNode(null)
    rotation.set(0)
    resetActiveSegment()
    haptic.drill()
    playEnterAnimation(0.82)
  }, [pendingDrillNode, drillIn, rotation, resetActiveSegment, playEnterAnimation])

  useEffect(() => {
    if (!pendingDrillNode) return
    wheelOpacity.set(
      withTiming(0, { duration: MOTION.transitionOutMs }, () => {
        scheduleOnRN(applyDrillIn)
      }),
    )
    wheelScale.set(withTiming(1.14, { duration: MOTION.transitionOutMs }))
  }, [pendingDrillNode, applyDrillIn, wheelOpacity, wheelScale])

  const applyBack = useCallback(() => {
    if (pendingBackIdx !== null) navigateBack(pendingBackIdx)
    setPendingBackIdx(null)
    rotation.set(0)
    resetActiveSegment()
    haptic.drill()
    playEnterAnimation(1.16)
  }, [pendingBackIdx, navigateBack, rotation, resetActiveSegment, playEnterAnimation])

  useEffect(() => {
    if (pendingBackIdx === null) return
    wheelOpacity.set(
      withTiming(0, { duration: MOTION.transitionOutMs }, () => {
        scheduleOnRN(applyBack)
      }),
    )
    wheelScale.set(withTiming(0.86, { duration: MOTION.transitionOutMs }))
  }, [pendingBackIdx, applyBack, wheelOpacity, wheelScale])

  const requestDrillIn = useCallback((node: FlavorNode) => {
    setPendingDrillNode(node)
  }, [])

  const requestNavigateBack = useCallback(
    (index: number) => {
      const doFadeIn = () => {
        navigateBack(index)
        resetActiveSegment()
        rotation.set(0)
        haptic.drill()
        playEnterAnimation(1.12)
      }

      wheelOpacity.set(
        withTiming(0, { duration: MOTION.transitionOutMs }, () => {
          scheduleOnRN(doFadeIn)
        }),
      )
      wheelScale.set(withTiming(0.88, { duration: MOTION.transitionOutMs }))
    },
    [navigateBack, resetActiveSegment, rotation, wheelOpacity, wheelScale, playEnterAnimation],
  )

  const playLeafAcknowledgement = useCallback(() => {
    wheelOpacity.set(
      withTiming(0.35, { duration: 100 }, () => {
        wheelOpacity.set(withTiming(1, { duration: MOTION.fadeMs }))
      }),
    )
  }, [wheelOpacity])

  return {
    wheelOpacity,
    wheelScale,
    requestDrillIn,
    requestNavigateBack,
    playLeafAcknowledgement,
  }
}
