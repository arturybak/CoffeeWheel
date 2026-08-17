import { useCallback, useEffect, useMemo, useState } from "react"
import { LayoutChangeEvent, StyleSheet, useWindowDimensions, View } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { MAX_CUP_NOTES, useTasting } from "@/features/tasting"
import { spacing } from "@/theme/spacing"
import { haptic } from "@/utils/haptics"

import { CupNotes } from "./components/CupNotes"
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
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { activePath, currentItems, drillIn, navigateBack, popPathLevel, resetToRoot, isLeaf } =
    useWheelState()
  const { addToCup, removeFromCup, commitCup, discardCup, savePulse, latestTasting, cup } =
    useTasting()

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

  const handleAddToCup = useCallback(() => {
    const selectionIndex = committedIndex.get()
    const node = currentItems[selectionIndex]
    if (!node) return

    const postAdd = addToCup(activePath, node, selectionIndex)
    if (postAdd === "full") return

    haptic.save()

    if (postAdd === "resetToRoot") {
      requestResetToRoot({ haptic: false })
    } else if (postAdd === "snapToOrigin") {
      snapToOrigin()
    }
  }, [activePath, addToCup, committedIndex, currentItems, requestResetToRoot, snapToOrigin])

  const handleCommitCup = useCallback(() => {
    if (!commitCup()) return
    haptic.save()
  }, [commitCup])

  const isIdle = activePath.length === 0
  const cupNoteCount = cup?.paths.length ?? 0
  const hasCup = cupNoteCount > 0
  const cupFull = cupNoteCount >= MAX_CUP_NOTES
  // Cup owns the top-right rail; hide the decorative last-tasting pointer while it's open.
  const showTastingHint = isIdle && hasLastTasting(latestTasting) && !hasCup

  // empty cup removes the pill
  useEffect(() => {
    if (!hasCup) setDrawerOpen(false)
  }, [hasCup])

  return (
    <View style={styles.root}>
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

          {hasCup && cup ? (
            <View
              style={[
                styles.cupRail,
                {
                  right: wheelLayout.cupPaddingH,
                  width: wheelLayout.cupColumnWidth,
                },
              ]}
              pointerEvents="box-none"
            >
              <CupNotes
                cup={cup}
                cupFull={cupFull}
                noteCount={cup.paths.length}
                drawerOpen={drawerOpen}
                onToggleDrawer={() => {
                  haptic.snap()
                  setDrawerOpen((open) => !open)
                }}
                onCommit={handleCommitCup}
                onRemove={removeFromCup}
                onDiscard={discardCup}
              />
            </View>
          ) : null}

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
              onAddToCup={handleAddToCup}
              addDisabled={cupFull}
            />
          </View>
        </View>
      </TabScreenLayout>
    </View>
  )
}

const styles = StyleSheet.create({
  cupRail: {
    position: "absolute",
    top: spacing.xs,
    zIndex: 12,
  },
  heroAnchor: {
    justifyContent: "flex-end",
    pointerEvents: "box-none",
    position: "absolute",
    top: 0,
    zIndex: 10,
  },
  root: {
    flex: 1,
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
