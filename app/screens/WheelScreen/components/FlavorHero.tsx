import { useEffect, useRef } from "react"
import { Pressable, StyleSheet, TextStyle, ViewStyle } from "react-native"
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated"

import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"
import { wheelReadableText } from "@/theme/wheelContrast"

import { getDepthLabelTx } from "../utils/getDepthLabel"
import { getSegmentLabelColor } from "../utils/getSegmentLabelColor"
import { playHeroMotion, playSavePulse, springUi } from "../utils/wheelMotion"
import { segmentRowOffset } from "../utils/wheelSegmentMath"

const ROW_HEIGHT = 44 // heading preset line height
const LABEL_MIN_FONT_SCALE = 0.8

interface FlavorHeroProps {
  items: FlavorNode[]
  rotation: SharedValue<number>
  wheelOpacity: SharedValue<number>
  node: FlavorNode | null
  pathDepth: number
  isLeaf: boolean
  isDragging: SharedValue<boolean>
  savePulse: number
  onGoDeeper: () => void
  onSave: () => void
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

function DrumRow({
  item,
  index,
  itemCount,
  rotation,
  isDragging,
}: {
  item: FlavorNode
  index: number
  itemCount: number
  rotation: SharedValue<number>
  isDragging: SharedValue<boolean>
}) {
  const style = useAnimatedStyle(() => {
    const dist = segmentRowOffset(index, rotation.get(), itemCount)
    const ad = Math.abs(dist)

    return {
      opacity: ad < 0.5 ? 1 : isDragging.get() && ad <= 1 ? 0.42 : 0,
      transform: [{ translateY: dist * ROW_HEIGHT }],
    }
  })

  return (
    <Animated.View style={[styles.drumRow, style]} pointerEvents="none">
      <Text
        text={item.label}
        preset="heading"
        style={[styles.flavorName, { color: item.color }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={LABEL_MIN_FONT_SCALE}
      />
    </Animated.View>
  )
}

export function FlavorHero({
  items,
  rotation,
  wheelOpacity,
  node,
  pathDepth,
  isLeaf,
  isDragging,
  savePulse,
  onGoDeeper,
  onSave,
}: FlavorHeroProps) {
  const { themed } = useAppTheme()
  const opacity = useSharedValue(0)
  const translateY = useSharedValue<number>(spacing.sm)
  const nameScale = useSharedValue(1)
  const primaryScale = useSharedValue(1)
  const isFirstLevel = useRef(true)

  useEffect(() => {
    if (!node) return
    const initial = isFirstLevel.current
    isFirstLevel.current = false
    playHeroMotion(opacity, translateY, initial)
    // pathDepth only — the drum picker tracks rotation; replay enter motion on drill/back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathDepth])

  useEffect(() => {
    if (savePulse > 0) playSavePulse(nameScale)
  }, [savePulse, nameScale])

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.get() * wheelOpacity.get() * (isDragging.get() ? 0.55 : 1),
    transform: [{ translateY: translateY.get() }],
  }))

  const nameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: nameScale.get() }],
  }))

  const primaryStyle = useAnimatedStyle(() => ({
    transform: [{ scale: primaryScale.get() }],
  }))

  if (!node || items.length === 0) return null

  const primaryButtonTextColor = getSegmentLabelColor(node.color, true, wheelReadableText)

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Text
        tx={getDepthLabelTx(pathDepth, isLeaf)}
        size="xxs"
        weight="medium"
        style={themed($depthLabel)}
      />

      <Animated.View style={[styles.pickerWindow, nameStyle]}>
        {items.map((item, index) => (
          <DrumRow
            key={item.id}
            item={item}
            index={index}
            itemCount={items.length}
            rotation={rotation}
            isDragging={isDragging}
          />
        ))}
      </Animated.View>

      {!isLeaf && (
        <AnimatedPressable
          style={[styles.primaryButton, { backgroundColor: node.color }, primaryStyle]}
          onPress={onGoDeeper}
          onPressIn={() => springUi(primaryScale, 0.96)}
          onPressOut={() => springUi(primaryScale, 1)}
        >
          <Text
            tx="wheelScreen:goDeeper"
            weight="semiBold"
            size="xs"
            style={{ color: primaryButtonTextColor }}
          />
        </AnimatedPressable>
      )}

      <Pressable style={[styles.secondaryButton, themed($secondaryButton)]} onPress={onSave}>
        <Text
          tx="wheelScreen:saveToSession"
          weight="semiBold"
          size="xs"
          style={themed($secondaryButtonText)}
        />
      </Pressable>
    </Animated.View>
  )
}

const $depthLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  letterSpacing: 0.6,
  textAlign: "right",
  textTransform: "uppercase",
})

const $secondaryButton: ThemedStyle<ViewStyle> = (theme) => ({
  borderColor: theme.colors.border,
})

const $secondaryButtonText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-end",
    alignSelf: "stretch",
    gap: spacing.md,
  },
  drumRow: {
    alignItems: "flex-end",
    height: ROW_HEIGHT,
    justifyContent: "center",
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
  },
  flavorName: {
    textAlign: "right",
    width: "100%",
  },
  pickerWindow: {
    alignSelf: "stretch",
    height: ROW_HEIGHT,
    overflow: "hidden",
    position: "relative",
  },
  primaryButton: {
    alignItems: "center",
    alignSelf: "stretch",
    borderRadius: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  secondaryButton: {
    alignItems: "center",
    alignSelf: "stretch",
    borderRadius: spacing.sm,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
})
