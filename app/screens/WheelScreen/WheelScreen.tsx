import { useCallback, useMemo, useState } from "react"
import { LayoutChangeEvent, StyleSheet, useWindowDimensions, View } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { haptic } from "@/utils/haptics"

import { FlavorHero } from "./components/FlavorHero"
import { FlavorWheel } from "./components/FlavorWheel"
import { SessionLastHint } from "./components/SessionLastHint"
import { hasLastSession } from "./components/SessionStrip"
import { WheelTopChrome } from "./components/WheelTopChrome"
import { computeWheelLayout, estimateStageHeight } from "./constants/layout"
import { usePracticeSession } from "./hooks/usePracticeSession"
import { useSettledSegmentIndex } from "./hooks/useSettledSegmentIndex"
import { useWheelGesture } from "./hooks/useWheelGesture"
import { useWheelState } from "./hooks/useWheelState"
import { useWheelTransitions } from "./hooks/useWheelTransitions"
import { buildTastingPath } from "./utils/buildTastingPath"
import { snapWheelToOrigin } from "./utils/wheelMotion"

export function WheelScreen() {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const [stageHeight, setStageHeight] = useState(0)

  const { activePath, currentItems, drillIn, navigateBack, popPathLevel, resetToRoot, isLeaf } =
    useWheelState()
  const { saveSession, savePulse, latestSession } = usePracticeSession()

  const wheelLayout = useMemo(
    () => computeWheelLayout(screenWidth, stageHeight || estimateStageHeight(screenHeight)),
    [screenWidth, screenHeight, stageHeight],
  )

  const gestureHook = useWheelGesture(currentItems.length, wheelLayout)
  const { rotation, isDragging, activeIndex, settledIndex } = gestureHook

  const settledSegmentIndex = useSettledSegmentIndex(settledIndex)
  const heroNode = currentItems[settledSegmentIndex] ?? null

  const transitions = useWheelTransitions({
    drillIn,
    navigateBack,
    popPathLevel,
    resetToRoot,
    pathDepth: activePath.length,
    rotation,
    settledIndex,
  })

  const {
    wheelOpacity,
    wheelScale,
    chromeOpacity,
    requestDrillIn,
    requestNavigateBack,
    requestPopPathLevel,
    requestResetToRoot,
  } = transitions

  const handleStageLayout = useCallback((event: LayoutChangeEvent) => {
    const nextHeight = event.nativeEvent.layout.height
    setStageHeight((prev) => (Math.abs(prev - nextHeight) < 1 ? prev : nextHeight))
  }, [])

  const handleGoDeeper = useCallback(() => {
    const node = currentItems[settledIndex.get()]
    if (!node || isLeaf(node)) return
    requestDrillIn(node)
  }, [currentItems, settledIndex, isLeaf, requestDrillIn])

  const handleSave = useCallback(() => {
    const node = currentItems[settledIndex.get()]
    if (!node) return
    const path = buildTastingPath(activePath, node)
    saveSession(path)
    haptic.save()

    if (activePath.length > 0) {
      requestResetToRoot({ haptic: false })
    } else if (settledIndex.get() !== 0) {
      snapWheelToOrigin(rotation, settledIndex)
    }
  }, [activePath, currentItems, requestResetToRoot, rotation, saveSession, settledIndex])

  const isIdle = activePath.length === 0
  const showSessionHint = isIdle && hasLastSession(latestSession)

  return (
    <TabScreenLayout
      topChrome={
        <WheelTopChrome
          path={activePath}
          chromeOpacity={chromeOpacity}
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
            wheelOpacity={wheelOpacity}
            wheelScale={wheelScale}
            gestureHook={gestureHook}
          />
        </View>

        {showSessionHint ? <SessionLastHint /> : null}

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
            node={heroNode}
            pathDepth={activePath.length}
            isLeaf={heroNode != null && isLeaf(heroNode)}
            isDragging={isDragging}
            activeIndex={activeIndex}
            settledIndex={settledIndex}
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
