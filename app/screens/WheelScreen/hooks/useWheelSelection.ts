import { useCallback, useEffect, useMemo, useState } from "react"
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
import { snapWheelAndCommitSelection, snapWheelToOrigin } from "../utils/wheelMotion"
import {
  activeIndexFromRotation,
  nearestSnapRotation,
  rotationToSelectSegment,
  segmentIndexAtPoint,
} from "../utils/wheelSegmentMath"
import { isSelectionBlocked } from "../utils/wheelSelection"

const DRAG_SCALE = 0.009

function wheelSegmentTick() {
  "worklet"
  if (Platform.OS === "android") Presets.System.Android.segmentTick()
  else if (Platform.OS === "ios") Presets.System.selection()
}

export interface WheelSelectionReturn {
  rotation: SharedValue<number>
  /** Live segment under the needle — follows rotation during drag and snap. */
  liveIndex: SharedValue<number>
  /** Committed selection — updated once when a snap starts. */
  committedIndex: SharedValue<number>
  /** React mirror of committedIndex for heroNode. */
  committedSegmentIndex: number
  /** True while dragging or live ≠ committed. */
  blocked: SharedValue<boolean>
  gesture: ReturnType<typeof Gesture.Race>
  resetSelection: () => void
  snapToOrigin: () => void
}

export function useWheelSelection(itemCount: number, layout: WheelLayout): WheelSelectionReturn {
  const rotation = useSharedValue(0)
  const committedIndex = useSharedValue(0)
  const isDragging = useSharedValue(false)
  const hapticsOn = useSharedValue(false)
  const segCount = useSharedValue(itemCount)
  const rotationAtStart = useSharedValue(0)
  const [committedSegmentIndex, setCommittedSegmentIndex] = useState(0)

  const { wheelCx, wheelCenterY, wheelInnerR, wheelOuterR } = layout

  const { snapTo, snapToNearest } = useMemo(() => {
    const snapTo = (to: number) => {
      "worklet"
      snapWheelAndCommitSelection(rotation, to, segCount, committedIndex, hapticsOn)
    }

    const snapToNearest = () => {
      "worklet"
      const n = segCount.get()
      if (n === 0) return
      snapTo(nearestSnapRotation(rotation.get(), n))
    }

    return { snapTo, snapToNearest }
  }, [committedIndex, hapticsOn, rotation, segCount])

  useEffect(() => {
    hapticsOn.set(false)
    segCount.set(itemCount)
    committedIndex.set(0)
    if (itemCount > 0) snapToNearest()
  }, [committedIndex, hapticsOn, itemCount, segCount, snapToNearest])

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

  const liveIndex = useDerivedValue(() => activeIndexFromRotation(rotation.get(), segCount.get()))

  const blocked = useDerivedValue(() =>
    isSelectionBlocked(isDragging.get(), liveIndex.get(), committedIndex.get()),
  )

  useAnimatedReaction(
    () => liveIndex.get(),
    (current, previous) => {
      if (!hapticsOn.get() || previous === null || current === previous) return
      wheelSegmentTick()
    },
  )

  useAnimatedReaction(
    () => committedIndex.get(),
    (current, previous) => {
      if (previous === null || current !== previous) {
        scheduleOnRN(setCommittedSegmentIndex, current)
      }
    },
  )

  const resetSelection = useCallback(() => {
    rotation.set(0)
    committedIndex.set(0)
  }, [committedIndex, rotation])

  const snapToOrigin = useCallback(() => {
    snapWheelToOrigin(rotation, committedIndex)
  }, [committedIndex, rotation])

  return {
    rotation,
    liveIndex,
    committedIndex,
    committedSegmentIndex,
    blocked,
    gesture,
    resetSelection,
    snapToOrigin,
  }
}
