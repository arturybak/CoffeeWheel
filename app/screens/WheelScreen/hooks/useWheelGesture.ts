import { useEffect, useMemo } from "react"
import { Gesture } from "react-native-gesture-handler"
import {
  type SharedValue,
  useAnimatedReaction,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import { haptic } from "@/utils/haptics"

import { WHEEL_CONFIG } from "../constants/layout"
import { snapWheel } from "../utils/wheelMotion"
import {
  activeIndexFromRotation,
  nearestSnapRotation,
  rotationToSelectSegment,
  segmentIndexAtPoint,
} from "../utils/wheelSegmentMath"

const DRAG_SCALE = 0.009
const { wheelCx, wheelCenterY, wheelInnerR, wheelOuterR } = WHEEL_CONFIG

function fireSnapHaptic() {
  "worklet"
  scheduleOnRN(haptic.snap)
}

export interface WheelGestureReturn {
  rotation: SharedValue<number>
  activeIndex: SharedValue<number>
  isDragging: SharedValue<boolean>
  gesture: ReturnType<typeof Gesture.Race>
}

export function useWheelGesture(
  itemCount: number,
  onSelectionSettled: (index: number) => void,
): WheelGestureReturn {
  const rotation = useSharedValue(0)
  const isDragging = useSharedValue(false)
  const segCount = useSharedValue(itemCount)
  const rotationAtStart = useSharedValue(0)

  useEffect(() => {
    segCount.set(itemCount)
    if (itemCount > 0) {
      snapWheel(rotation, nearestSnapRotation(rotation.get(), itemCount))
    }
  }, [itemCount, rotation, segCount])

  const gesture = useMemo(() => {
    const pan = Gesture.Pan()
      .activeOffsetY([-4, 4])
      .onBegin(() => rotationAtStart.set(rotation.get()))
      .onUpdate((e) => {
        isDragging.set(true)
        rotation.set(rotationAtStart.get() + e.translationY * DRAG_SCALE)
      })
      .onEnd(() => {
        const n = segCount.get()
        if (n === 0) return
        snapWheel(rotation, nearestSnapRotation(rotation.get(), n))
        fireSnapHaptic()
      })
      .onFinalize(() => isDragging.set(false))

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

      snapWheel(rotation, targetRotation)
      fireSnapHaptic()
    })

    return Gesture.Race(pan, tap)
  }, [isDragging, rotation, rotationAtStart, segCount])

  const activeIndex = useDerivedValue(() => activeIndexFromRotation(rotation.get(), segCount.get()))

  // Bridge to React only when the wheel is not being dragged (release, tap, drill, count change).
  // onSelectionSettled must be a stable host fn (e.g. useState setter) — scheduleOnRN cannot
  // serialize inline closures or useCallback wrappers.
  useAnimatedReaction(
    () => ({ index: activeIndex.get(), dragging: isDragging.get() }),
    (current, previous) => {
      if (previous === null) return
      if (current.dragging) return

      const dragEnded = previous.dragging === true
      if (dragEnded || current.index !== previous.index) {
        scheduleOnRN(onSelectionSettled, current.index)
      }
    },
    [activeIndex, isDragging, onSelectionSettled],
  )

  return { rotation, activeIndex, isDragging, gesture }
}
