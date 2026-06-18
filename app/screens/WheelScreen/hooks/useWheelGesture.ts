import { useEffect, useMemo } from "react"
import { Platform } from "react-native"
import { Gesture } from "react-native-gesture-handler"
import { Presets } from "react-native-pulsar"
import {
  type SharedValue,
  useAnimatedReaction,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated"

import type { WheelLayout } from "../constants/layout"
import { snapWheelAndCommitSelection } from "../utils/wheelMotion"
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
  /** Live segment under the needle — follows rotation during drag and snap. */
  activeIndex: SharedValue<number>
  /** Committed selection — updated once when a snap animation finishes. */
  settledIndex: SharedValue<number>
  isDragging: SharedValue<boolean>
  gesture: ReturnType<typeof Gesture.Race>
}

export function useWheelGesture(itemCount: number, layout: WheelLayout): WheelGestureReturn {
  const rotation = useSharedValue(0)
  const settledIndex = useSharedValue(0)
  const isDragging = useSharedValue(false)
  const hapticsOn = useSharedValue(false)
  const segCount = useSharedValue(itemCount)
  const rotationAtStart = useSharedValue(0)

  const { wheelCx, wheelCenterY, wheelInnerR, wheelOuterR } = layout

  const { snapTo, snapToNearest } = useMemo(() => {
    const snapTo = (to: number) => {
      "worklet"
      snapWheelAndCommitSelection(rotation, to, segCount, settledIndex, hapticsOn)
    }

    const snapToNearest = () => {
      "worklet"
      const n = segCount.get()
      if (n === 0) return
      snapTo(nearestSnapRotation(rotation.get(), n))
    }

    return { snapTo, snapToNearest }
  }, [hapticsOn, rotation, segCount, settledIndex])

  useEffect(() => {
    hapticsOn.set(false)
    segCount.set(itemCount)
    settledIndex.set(0)
    if (itemCount > 0) snapToNearest()
  }, [hapticsOn, itemCount, segCount, settledIndex, snapToNearest])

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
      .onEnd(snapToNearest)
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
      snapTo(targetRotation)
    })

    return Gesture.Race(pan, tap)
  }, [
    hapticsOn,
    isDragging,
    rotation,
    rotationAtStart,
    segCount,
    snapTo,
    snapToNearest,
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

  return { rotation, activeIndex, settledIndex, isDragging, gesture }
}
