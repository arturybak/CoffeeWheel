import { useCallback, useMemo, useState } from "react"
import { StyleSheet, View, type ViewStyle } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import { haptic } from "@/utils/haptics"

import { FlavorHero } from "./components/FlavorHero"
import { FlavorWheel } from "./components/FlavorWheel"
import { PathGradientBar } from "./components/PathGradientBar"
import { SessionStrip } from "./components/SessionStrip"
import { WHEEL_CONFIG } from "./constants/layout"
import { usePracticeSession } from "./hooks/usePracticeSession"
import { useWheelGesture } from "./hooks/useWheelGesture"
import { useWheelState } from "./hooks/useWheelState"
import { useWheelTransitions } from "./hooks/useWheelTransitions"
import { buildTastingPath } from "./utils/buildTastingPath"
import { snapWheel } from "./utils/wheelMotion"

export function WheelScreen() {
  const insets = useSafeAreaInsets()
  const { themed } = useAppTheme()

  const { activePath, currentItems, drillIn, navigateBack, popPathLevel, resetToRoot, isLeaf } =
    useWheelState()
  const { saveSession, savePulse, latestSession } = usePracticeSession()
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0)

  const resetActiveSegment = useCallback(() => setActiveSegmentIndex(0), [])

  const gestureHook = useWheelGesture(currentItems.length, setActiveSegmentIndex)
  const { rotation, isDragging } = gestureHook

  const transitions = useWheelTransitions({
    drillIn,
    navigateBack,
    popPathLevel,
    resetToRoot,
    rotation,
    resetActiveSegment,
  })

  const {
    wheelOpacity,
    wheelScale,
    requestDrillIn,
    requestNavigateBack,
    requestPopPathLevel,
    requestResetToRoot,
  } = transitions

  const activeNode = currentItems[activeSegmentIndex] ?? null
  const pathColors = useMemo(() => activePath.map((n) => n.color), [activePath])
  const heroBottom =
    insets.bottom + WHEEL_CONFIG.heroPaddingBottom + WHEEL_CONFIG.sessionStripHeight

  const handleGoDeeper = useCallback(() => {
    const node = currentItems[activeSegmentIndex]
    if (!node || isLeaf(node)) return
    requestDrillIn(node)
  }, [currentItems, activeSegmentIndex, isLeaf, requestDrillIn])

  const handleSave = useCallback(() => {
    if (!activeNode) return
    const path = buildTastingPath(activePath, activeNode)
    saveSession(path)
    haptic.save()

    if (activePath.length > 0) {
      requestResetToRoot({ haptic: false })
    } else if (activeSegmentIndex !== 0) {
      resetActiveSegment()
      snapWheel(rotation, 0)
    }
  }, [
    activeNode,
    activePath,
    activeSegmentIndex,
    saveSession,
    requestResetToRoot,
    resetActiveSegment,
    rotation,
  ])

  return (
    <View style={themed($root)}>
      <View style={{ paddingTop: insets.top }}>
        <PathGradientBar
          path={activePath}
          wheelOpacity={wheelOpacity}
          onPopPathLevel={requestPopPathLevel}
          onNavigateTo={requestNavigateBack}
        />
      </View>

      <View style={styles.contentArea}>
        <View
          style={[
            styles.wheelSlot,
            {
              height: WHEEL_CONFIG.wheelCanvasHeight,
              width: WHEEL_CONFIG.wheelCanvasWidth,
            },
          ]}
          pointerEvents="box-none"
        >
          <FlavorWheel
            items={currentItems}
            outerR={WHEEL_CONFIG.wheelOuterR}
            innerR={WHEEL_CONFIG.wheelInnerR}
            cx={WHEEL_CONFIG.wheelCx}
            cy={WHEEL_CONFIG.wheelCenterY}
            canvasHeight={WHEEL_CONFIG.wheelCanvasHeight}
            pathColors={pathColors}
            wheelOpacity={wheelOpacity}
            wheelScale={wheelScale}
            gestureHook={gestureHook}
          />
        </View>

        <View
          style={[
            styles.heroAnchor,
            {
              bottom: heroBottom,
              left: WHEEL_CONFIG.heroMinLeft,
              right: WHEEL_CONFIG.heroPaddingH,
            },
          ]}
          pointerEvents="box-none"
        >
          <FlavorHero
            items={currentItems}
            rotation={rotation}
            wheelOpacity={wheelOpacity}
            node={activeNode}
            pathDepth={activePath.length}
            isLeaf={activeNode != null && isLeaf(activeNode)}
            isDragging={isDragging}
            savePulse={savePulse}
            onGoDeeper={handleGoDeeper}
            onSave={handleSave}
          />
        </View>
      </View>

      <View style={styles.sessionAnchor} pointerEvents="box-none">
        <SessionStrip session={latestSession} bottomInset={insets.bottom} />
      </View>
    </View>
  )
}

const $root: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.background,
  flex: 1,
})

const styles = StyleSheet.create({
  contentArea: {
    flex: 1,
    minHeight: 0,
    overflow: "visible",
    position: "relative",
  },
  heroAnchor: {
    justifyContent: "flex-end",
    pointerEvents: "box-none",
    position: "absolute",
    top: 0,
    zIndex: 10,
  },
  sessionAnchor: {
    bottom: 0,
    left: 0,
    position: "absolute",
    right: 0,
    zIndex: 5,
  },
  wheelSlot: {
    left: 0,
    position: "absolute",
    top: 0,
    zIndex: 1,
  },
})
