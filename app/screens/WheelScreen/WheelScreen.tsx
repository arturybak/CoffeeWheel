import { useCallback, useEffect, useMemo, useState } from "react"
import { Dimensions, StyleSheet, View } from "react-native"
import {
  runOnJS,
  useAnimatedReaction,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import type { FlavorNode } from "@/data/flavorWheel"

import { BreadcrumbBar } from "./components/BreadcrumbBar"
import { FlavorWheel } from "./components/FlavorWheel"
import { SelectionPanel } from "./components/SelectionPanel"
import { useWheelGesture } from "./hooks/useWheelGesture"
import { useWheelState } from "./hooks/useWheelState"

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")

const WHEEL_OUTER_R = SCREEN_WIDTH * 0.84
const WHEEL_INNER_R = SCREEN_WIDTH * 0.12
const WHEEL_CX = 0
const PATH_BAR_HEIGHT = 60

const TRANSITION_OUT_MS = 160
const TRANSITION_IN_MS = 280

const BG_LIGHT = "#F4F2F1"

export function WheelScreen() {
  const insets = useSafeAreaInsets()

  // Wheel center sits in the middle of the content area below the header
  const contentTop = insets.top + PATH_BAR_HEIGHT
  const wheelCY = contentTop + (SCREEN_HEIGHT - contentTop) * 0.5

  const { activePath, currentItems, drillIn, navigateBack, isLeaf } = useWheelState()
  const gestureHook = useWheelGesture(currentItems.length)
  const { rotation, activeIndex, isDragging } = gestureHook

  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0)
  const [isDraggingJS, setIsDraggingJS] = useState(false)

  useAnimatedReaction(
    () => activeIndex.get(),
    (current, previous) => {
      if (current !== previous) {
        runOnJS(setActiveSegmentIndex)(current)
      }
    },
    [activeIndex],
  )

  useAnimatedReaction(
    () => isDragging.get(),
    (current, previous) => {
      if (current !== previous) {
        runOnJS(setIsDraggingJS)(current)
      }
    },
    [isDragging],
  )

  const wheelOpacity = useSharedValue(1)
  const wheelScale = useSharedValue(1)

  const [pendingDrillNode, setPendingDrillNode] = useState<FlavorNode | null>(null)
  const [pendingBackIdx, setPendingBackIdx] = useState<number | null>(null)

  // ─── Drill-in ─────────────────────────────────────────────────────────────
  const applyDrillIn = useCallback(() => {
    if (pendingDrillNode) drillIn(pendingDrillNode)
    setPendingDrillNode(null)
    rotation.set(0)
    setActiveSegmentIndex(0)
    wheelScale.set(0.82)
    wheelOpacity.set(withTiming(1, { duration: TRANSITION_IN_MS }))
    wheelScale.set(withSpring(1, { damping: 18, stiffness: 180 }))
  }, [pendingDrillNode, drillIn, rotation, wheelScale, wheelOpacity])

  useEffect(() => {
    if (!pendingDrillNode) return
    wheelOpacity.set(
      withTiming(0, { duration: TRANSITION_OUT_MS }, () => {
        runOnJS(applyDrillIn)()
      }),
    )
    wheelScale.set(withTiming(1.14, { duration: TRANSITION_OUT_MS }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingDrillNode])

  // ─── Navigate back ────────────────────────────────────────────────────────
  const applyBack = useCallback(() => {
    if (pendingBackIdx !== null) navigateBack(pendingBackIdx)
    setPendingBackIdx(null)
    rotation.set(0)
    setActiveSegmentIndex(0)
    wheelScale.set(1.16)
    wheelOpacity.set(withTiming(1, { duration: TRANSITION_IN_MS }))
    wheelScale.set(withSpring(1, { damping: 18, stiffness: 180 }))
  }, [pendingBackIdx, navigateBack, rotation, wheelScale, wheelOpacity])

  useEffect(() => {
    if (pendingBackIdx === null) return
    wheelOpacity.set(
      withTiming(0, { duration: TRANSITION_OUT_MS }, () => {
        runOnJS(applyBack)()
      }),
    )
    wheelScale.set(withTiming(0.86, { duration: TRANSITION_OUT_MS }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingBackIdx])

  // ─── Handlers ─────────────────────────────────────────────────────────────
  const handleSelect = useCallback(() => {
    const node = currentItems[activeSegmentIndex]
    if (!node) return

    if (isLeaf(node)) {
      wheelOpacity.set(
        withTiming(0.35, { duration: 100 }, () => {
          wheelOpacity.set(withTiming(1, { duration: 220 }))
        }),
      )
      return
    }

    setPendingDrillNode(node)
  }, [currentItems, activeSegmentIndex, isLeaf, wheelOpacity])

  const handleBreadcrumbBack = useCallback(
    (index: number) => {
      const doFadeIn = () => {
        navigateBack(index)
        setActiveSegmentIndex(0)
        rotation.set(0)
        wheelScale.set(1.12)
        wheelOpacity.set(withTiming(1, { duration: TRANSITION_IN_MS }))
        wheelScale.set(withSpring(1, { damping: 18, stiffness: 180 }))
      }

      wheelOpacity.set(
        withTiming(0, { duration: TRANSITION_OUT_MS }, () => {
          runOnJS(doFadeIn)()
        }),
      )
      wheelScale.set(withTiming(0.88, { duration: TRANSITION_OUT_MS }))
    },
    [navigateBack, rotation, wheelOpacity, wheelScale],
  )

  const activeNode = currentItems[activeSegmentIndex] ?? null
  const pathColors = useMemo(() => activePath.map((n) => n.color), [activePath])

  return (
    <View style={styles.root}>
      <FlavorWheel
        items={currentItems}
        outerR={WHEEL_OUTER_R}
        innerR={WHEEL_INNER_R}
        cx={WHEEL_CX}
        cy={wheelCY}
        activeSegmentIndex={activeSegmentIndex}
        pathColors={pathColors}
        wheelOpacity={wheelOpacity}
        wheelScale={wheelScale}
        gestureHook={gestureHook}
      />

      {/* Path indicator bar — sits above the wheel */}
      <View style={[styles.topBar, { paddingTop: insets.top }]}>
        <BreadcrumbBar path={activePath} onNavigateBack={handleBreadcrumbBack} />
      </View>

      {/* Selection panel — lower-right corner */}
      <View
        style={[styles.panelWrapper, { bottom: Math.max(insets.bottom + 24, 40) }]}
        pointerEvents="box-none"
      >
        <SelectionPanel
          node={activeNode}
          isLeaf={activeNode ? isLeaf(activeNode) : false}
          isDragging={isDraggingJS}
          onSelect={handleSelect}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  panelWrapper: {
    pointerEvents: "box-none",
    position: "absolute",
    right: 14,
    zIndex: 10,
  },
  root: {
    backgroundColor: BG_LIGHT,
    flex: 1,
  },
  topBar: {
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 10,
  },
})
