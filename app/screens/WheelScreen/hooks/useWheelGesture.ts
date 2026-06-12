import { useCallback, useEffect, useMemo, useRef } from "react"
import { Platform } from "react-native"
import { Gesture } from "react-native-gesture-handler"
import { Presets } from "react-native-pulsar"
import {
  type SharedValue,
  useAnimatedReaction,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import type { WheelLayout } from "../constants/layout"
import { snapWheel } from "../utils/wheelMotion"
import {
  activeIndexFromRotation,
  nearestSnapRotation,
  rotationToSelectSegment,
  segmentIndexAtPoint,
} from "../utils/wheelSegmentMath"

const DRAG_SCALE = 0.009

function wheelSegmentTick() {
  "worklet"
  if (Platform.OS === "android") Presets.System.Android.segmentTick()
  else if (Platform.OS === "ios") Presets.System.selection()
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
  layout: WheelLayout,
): WheelGestureReturn {
  const rotation = useSharedValue(0)
  const isDragging = useSharedValue(false)
  const hapticsOn = useSharedValue(false)
  const segCount = useSharedValue(itemCount)
  const rotationAtStart = useSharedValue(0)

  const onSelectionSettledRef = useRef(onSelectionSettled)
  onSelectionSettledRef.current = onSelectionSettled

  const notifySelectionSettled = useCallback((index: number) => {
    onSelectionSettledRef.current(index)
  }, [])

  const { wheelCx, wheelCenterY, wheelInnerR, wheelOuterR } = layout

  useEffect(() => {
    hapticsOn.set(false)
    segCount.set(itemCount)
    if (itemCount > 0) {
      snapWheel(rotation, nearestSnapRotation(rotation.get(), itemCount))
    }
  }, [hapticsOn, itemCount, rotation, segCount])

  const gesture = useMemo(() => {
    const pan = Gesture.Pan()
      .activeOffsetY([-4, 4])
      .onBegin(() => {
        rotationAtStart.set(rotation.get())
        hapticsOn.set(true)
      })
      .onUpdate((e) => {
        isDragging.set(true)
        rotation.set(rotationAtStart.get() + e.translationY * DRAG_SCALE)
      })
      .onEnd(() => {
        const n = segCount.get()
        if (n === 0) return
        snapWheel(rotation, nearestSnapRotation(rotation.get(), n), () => hapticsOn.set(false))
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

      hapticsOn.set(true)
      snapWheel(rotation, targetRotation, () => hapticsOn.set(false))
    })

    return Gesture.Race(pan, tap)
  }, [
    hapticsOn,
    isDragging,
    rotation,
    rotationAtStart,
    segCount,
    wheelCenterY,
    wheelCx,
    wheelInnerR,
    wheelOuterR,
  ])

  const activeIndex = useDerivedValue(() => activeIndexFromRotation(rotation.get(), segCount.get()))

  useAnimatedReaction(
    () => activeIndex.get(),
    (current, previous) => {
      if (!hapticsOn.get() || previous === null || current === previous) return
      wheelSegmentTick()
    },
  )

  useAnimatedReaction(
    () => ({ index: activeIndex.get(), dragging: isDragging.get() }),
    (current, previous) => {
      if (previous === null || current.dragging) return
      if (previous.dragging || current.index !== previous.index) {
        scheduleOnRN(notifySelectionSettled, current.index)
      }
    },
    [notifySelectionSettled],
  )

  return { rotation, activeIndex, isDragging, gesture }
}
