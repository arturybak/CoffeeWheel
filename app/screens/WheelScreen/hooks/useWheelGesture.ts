import { useEffect, useMemo } from "react"
import { Gesture } from "react-native-gesture-handler"
import { useDerivedValue, useSharedValue, withSpring } from "react-native-reanimated"

const DRAG_SCALE = 0.009
const SPRING_CONFIG = { damping: 24, stiffness: 200, mass: 0.8 }

export interface WheelGestureReturn {
  rotation: ReturnType<typeof useSharedValue<number>>
  activeIndex: ReturnType<typeof useDerivedValue<number>>
  isDragging: ReturnType<typeof useSharedValue<boolean>>
  gesture: ReturnType<typeof Gesture.Pan>
}

export function useWheelGesture(itemCount: number): WheelGestureReturn {
  const rotation = useSharedValue(0)
  const isDragging = useSharedValue(false)

  // Keep itemCount accessible on the UI thread without recreating the gesture
  const segCount = useSharedValue(itemCount)
  // Track rotation at gesture start for cumulative translationY offset
  const rotationAtStart = useSharedValue(0)

  useEffect(() => {
    segCount.set(itemCount)
    // Snap to nearest segment for the new item count
    const n = itemCount
    if (n > 0) {
      const segAngle = (2 * Math.PI) / n
      const nearest = Math.round(rotation.get() / segAngle)
      rotation.set(withSpring(nearest * segAngle, SPRING_CONFIG))
    }
  }, [itemCount, rotation, segCount])

  const gesture = useMemo(
    () =>
      Gesture.Pan()
        .onBegin(() => {
          isDragging.set(true)
          rotationAtStart.set(rotation.get())
        })
        .onUpdate((e) => {
          // translationY is cumulative from gesture start
          // Drag up (negative Y) = clockwise rotation = higher rotation value
          rotation.set(rotationAtStart.get() + e.translationY * DRAG_SCALE)
        })
        .onEnd(() => {
          isDragging.set(false)
          const n = segCount.get()
          if (n === 0) return
          const segAngle = (2 * Math.PI) / n
          const nearest = Math.round(rotation.get() / segAngle)
          rotation.set(withSpring(nearest * segAngle, SPRING_CONFIG))
        }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rotation, rotationAtStart, segCount, isDragging],
  )

  // Segment index currently at 3 o'clock (the rightmost visible position)
  const activeIndex = useDerivedValue(() => {
    const n = segCount.get()
    if (n === 0) return 0
    const segAngle = (2 * Math.PI) / n
    const raw = Math.round(-rotation.get() / segAngle)
    return ((raw % n) + n) % n
  })

  return { rotation, activeIndex, isDragging, gesture }
}
