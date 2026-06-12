import { useCallback, useMemo, useState } from "react"
import { LayoutChangeEvent, StyleSheet, useWindowDimensions, View } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { haptic } from "@/utils/haptics"

import { FlavorHero } from "./components/FlavorHero"
import { FlavorWheel } from "./components/FlavorWheel"
import { WheelTopChrome } from "./components/WheelTopChrome"
import { computeWheelLayout, estimateStageHeight } from "./constants/layout"
import { usePracticeSession } from "./hooks/usePracticeSession"
import { useWheelGesture } from "./hooks/useWheelGesture"
import { useWheelState } from "./hooks/useWheelState"
import { useWheelTransitions } from "./hooks/useWheelTransitions"
import { buildTastingPath } from "./utils/buildTastingPath"
import { snapWheel } from "./utils/wheelMotion"

export function WheelScreen() {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const [stageHeight, setStageHeight] = useState(0)

  const { activePath, currentItems, drillIn, navigateBack, popPathLevel, resetToRoot, isLeaf } =
    useWheelState()
  const { saveSession, savePulse, latestSession } = usePracticeSession()
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0)

  const wheelLayout = useMemo(
    () => computeWheelLayout(screenWidth, stageHeight || estimateStageHeight(screenHeight)),
    [screenWidth, screenHeight, stageHeight],
  )

  const resetActiveSegment = useCallback(() => setActiveSegmentIndex(0), [])

  const gestureHook = useWheelGesture(currentItems.length, setActiveSegmentIndex, wheelLayout)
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

  const handleStageLayout = useCallback((event: LayoutChangeEvent) => {
    const nextHeight = event.nativeEvent.layout.height
    setStageHeight((prev) => (Math.abs(prev - nextHeight) < 1 ? prev : nextHeight))
  }, [])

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
    <TabScreenLayout
      topChrome={
        <WheelTopChrome
          path={activePath}
          wheelOpacity={wheelOpacity}
          lastSession={latestSession}
          onPopPathLevel={requestPopPathLevel}
          onNavigateTo={requestNavigateBack}
        />
      }
    >
      <View style={styles.stage} onLayout={handleStageLayout}>
        <View
          style={[
            styles.wheelSlot,
            {
              height: wheelLayout.wheelCanvasHeight,
              width: wheelLayout.wheelCanvasWidth,
            },
          ]}
          pointerEvents="box-none"
        >
          <FlavorWheel
            items={currentItems}
            outerR={wheelLayout.wheelOuterR}
            innerR={wheelLayout.wheelInnerR}
            cx={wheelLayout.wheelCx}
            cy={wheelLayout.wheelCenterY}
            canvasHeight={wheelLayout.wheelCanvasHeight}
            canvasWidth={wheelLayout.wheelCanvasWidth}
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
              bottom: wheelLayout.heroPaddingBottom,
              left: wheelLayout.heroMinLeft,
              right: wheelLayout.heroPaddingH,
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
    </TabScreenLayout>
  )
}

const styles = StyleSheet.create({
  heroAnchor: {
    justifyContent: "flex-end",
    pointerEvents: "box-none",
    position: "absolute",
    top: 0,
    zIndex: 10,
  },
  stage: {
    flex: 1,
    minHeight: 0,
    overflow: "visible",
    position: "relative",
  },
  wheelSlot: {
    left: 0,
    position: "absolute",
    top: 0,
    zIndex: 1,
  },
})
