import { useCallback, useMemo, useState } from "react"
import { LayoutChangeEvent, StyleSheet, useWindowDimensions, View } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { useTasting } from "@/features/tasting"
import { haptic } from "@/utils/haptics"

import { FlavorHero } from "./components/FlavorHero"
import { FlavorWheel } from "./components/FlavorWheel"
import { TastingLastHint } from "./components/TastingLastHint"
import { hasLastTasting } from "./components/TastingStrip"
import { WheelTopChrome } from "./components/WheelTopChrome"
import { computeWheelLayout, estimateStageHeight } from "./constants/layout"
import { useWheelSelection } from "./hooks/useWheelSelection"
import { useWheelState } from "./hooks/useWheelState"
import { useWheelTransitions } from "./hooks/useWheelTransitions"

export function WheelScreen() {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const [stageHeight, setStageHeight] = useState(0)

  const { activePath, currentItems, drillIn, navigateBack, popPathLevel, resetToRoot, isLeaf } =
    useWheelState()
  const { saveFromWheel, savePulse, latestTasting } = useTasting()

  const wheelLayout = useMemo(
    () => computeWheelLayout(screenWidth, stageHeight || estimateStageHeight(screenHeight)),
    [screenWidth, screenHeight, stageHeight],
  )

  const selection = useWheelSelection(currentItems.length, wheelLayout)
  const {
    rotation,
    liveIndex,
    committedIndex,
    committedSegmentIndex,
    blocked,
    resetSelection,
    snapToOrigin,
  } = selection

  const heroNode = currentItems[committedSegmentIndex] ?? null

  const transitions = useWheelTransitions({
    drillIn,
    navigateBack,
    popPathLevel,
    resetToRoot,
    pathDepth: activePath.length,
    resetSelection,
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
    const node = currentItems[committedIndex.get()]
    if (!node || isLeaf(node)) return
    requestDrillIn(node)
  }, [committedIndex, currentItems, isLeaf, requestDrillIn])

  const handleSave = useCallback(() => {
    const selectionIndex = committedIndex.get()
    const node = currentItems[selectionIndex]
    if (!node) return

    const postSave = saveFromWheel(activePath, node, selectionIndex)
    haptic.save()

    if (postSave === "resetToRoot") {
      requestResetToRoot({ haptic: false })
    } else if (postSave === "snapToOrigin") {
      snapToOrigin()
    }
  }, [activePath, committedIndex, currentItems, requestResetToRoot, saveFromWheel, snapToOrigin])

  const isIdle = activePath.length === 0
  const showTastingHint = isIdle && hasLastTasting(latestTasting)

  return (
    <TabScreenLayout
      topChrome={
        <WheelTopChrome
          path={activePath}
          chromeOpacity={chromeOpacity}
          lastTasting={latestTasting}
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
            selection={selection}
          />
        </View>

        {showTastingHint ? <TastingLastHint /> : null}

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
            liveIndex={liveIndex}
            blocked={blocked}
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
