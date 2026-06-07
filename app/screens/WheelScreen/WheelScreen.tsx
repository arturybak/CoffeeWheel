import { useCallback, useMemo, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useAnimatedReaction } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { scheduleOnRN } from "react-native-worklets"

import { BreadcrumbBar } from "./components/BreadcrumbBar"
import { FlavorWheel } from "./components/FlavorWheel"
import { SelectionPanel } from "./components/SelectionPanel"
import { WHEEL_CONFIG, SCREEN } from "./constants/layout"
import { useWheelGesture } from "./hooks/useWheelGesture"
import { useWheelState } from "./hooks/useWheelState"
import { useWheelTransitions } from "./hooks/useWheelTransitions"

const BG_LIGHT = "#F4F2F1"

export function WheelScreen() {
  const insets = useSafeAreaInsets()

  const contentTop = insets.top + WHEEL_CONFIG.pathBarHeight
  const wheelCY = contentTop + (SCREEN.height - contentTop) * 0.5

  const { activePath, currentItems, drillIn, navigateBack, isLeaf } = useWheelState()
  const gestureHook = useWheelGesture(currentItems.length)
  const { rotation, activeIndex, isDragging } = gestureHook

  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0)
  const [isDraggingJS, setIsDraggingJS] = useState(false)

  const resetActiveSegment = useCallback(() => {
    setActiveSegmentIndex(0)
  }, [])

  const transitions = useWheelTransitions({
    drillIn,
    navigateBack,
    rotation,
    resetActiveSegment,
  })

  const { wheelOpacity, wheelScale, requestDrillIn, requestNavigateBack, playLeafAcknowledgement } =
    transitions

  useAnimatedReaction(
    () => activeIndex.get(),
    (current, previous) => {
      if (current !== previous) {
        scheduleOnRN(setActiveSegmentIndex, current)
      }
    },
    [activeIndex],
  )

  useAnimatedReaction(
    () => isDragging.get(),
    (current, previous) => {
      if (current !== previous) {
        scheduleOnRN(setIsDraggingJS, current)
      }
    },
    [isDragging],
  )

  const handleSelect = useCallback(() => {
    const node = currentItems[activeSegmentIndex]
    if (!node) return

    if (isLeaf(node)) {
      playLeafAcknowledgement()
      return
    }

    requestDrillIn(node)
  }, [currentItems, activeSegmentIndex, isLeaf, playLeafAcknowledgement, requestDrillIn])

  const activeNode = currentItems[activeSegmentIndex] ?? null
  const pathColors = useMemo(() => activePath.map((n) => n.color), [activePath])

  return (
    <View style={styles.root}>
      <FlavorWheel
        items={currentItems}
        outerR={WHEEL_CONFIG.wheelOuterR}
        innerR={WHEEL_CONFIG.wheelInnerR}
        cx={WHEEL_CONFIG.wheelCx}
        cy={wheelCY}
        activeSegmentIndex={activeSegmentIndex}
        pathColors={pathColors}
        wheelOpacity={wheelOpacity}
        wheelScale={wheelScale}
        gestureHook={gestureHook}
      />

      <View style={[styles.topBar, { paddingTop: insets.top }]}>
        <BreadcrumbBar path={activePath} onNavigateBack={requestNavigateBack} />
      </View>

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
