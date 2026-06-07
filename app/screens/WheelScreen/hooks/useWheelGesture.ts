import { useEffect, useMemo } from "react"
import { Gesture } from "react-native-gesture-handler"
import { useDerivedValue, useSharedValue, withSpring } from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import { haptic } from "@/utils/haptics"

import { WHEEL_CONFIG } from "../constants/layout"
import { MOTION } from "../constants/motion"
import {
  activeIndexFromRotation,
  nearestSnapRotation,
  rotationToSelectSegment,
  segmentIndexAtPoint,
} from "../utils/wheelSegmentHitTest"

const DRAG_SCALE = 0.009

const { wheelCx, wheelCenterY, wheelInnerR, wheelOuterR } = WHEEL_CONFIG

function fireSnapHaptic() {
  "worklet"
  scheduleOnRN(haptic.snap)
}

export interface WheelGestureReturn {
  rotation: ReturnType<typeof useSharedValue<number>>
  activeIndex: ReturnType<typeof useDerivedValue<number>>
  isDragging: ReturnType<typeof useSharedValue<boolean>>
  gesture: ReturnType<typeof Gesture.Exclusive>
}

export function useWheelGesture(itemCount: number): WheelGestureReturn {
  const rotation = useSharedValue(0)
  const isDragging = useSharedValue(false)
  const segCount = useSharedValue(itemCount)
  const rotationAtStart = useSharedValue(0)

  useEffect(() => {
    segCount.set(itemCount)
    if (itemCount > 0) {
      rotation.set(withSpring(nearestSnapRotation(rotation.get(), itemCount), MOTION.snapSpring))
    }
  }, [itemCount, rotation, segCount])

  const gesture = useMemo(() => {
    const pan = Gesture.Pan()
      .onBegin(() => {
        isDragging.set(true)
        rotationAtStart.set(rotation.get())
      })
      .onUpdate((e) => {
        rotation.set(rotationAtStart.get() + e.translationY * DRAG_SCALE)
      })
      .onEnd(() => {
        isDragging.set(false)
        const n = segCount.get()
        if (n === 0) return
        rotation.set(withSpring(nearestSnapRotation(rotation.get(), n), MOTION.snapSpring))
        fireSnapHaptic()
      })

    const tap = Gesture.Tap().onEnd((e) => {
      const n = segCount.get()
      if (n === 0) return

      const tappedIndex = segmentIndexAtPoint(
        e.x,
        e.y,
        wheelCx,
        wheelCenterY,
        wheelInnerR,
        wheelOuterR,
        rotation.get(),
        n,
      )
      if (tappedIndex === null) return

      const targetRotation = rotationToSelectSegment(rotation.get(), tappedIndex, n)
      if (targetRotation === null) return

      rotation.set(withSpring(targetRotation, MOTION.snapSpring))
      fireSnapHaptic()
    })

    return Gesture.Exclusive(pan, tap)
  }, [isDragging, rotation, rotationAtStart, segCount])

  const activeIndex = useDerivedValue(() => activeIndexFromRotation(rotation.get(), segCount.get()))

  return { rotation, activeIndex, isDragging, gesture }
}
