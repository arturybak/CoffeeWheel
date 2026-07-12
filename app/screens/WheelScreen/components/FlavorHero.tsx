import { useEffect, useMemo, useRef } from "react"
import { Image, StyleSheet, TextStyle } from "react-native"
import Animated, {
  type SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated"

import { Button } from "@/components/Button"
import { iconRegistry } from "@/components/Icon"
import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"
import { wheelReadableText } from "@/theme/wheelContrast"

import { getDepthLabelTx } from "../utils/getDepthLabel"
import { getSegmentLabelColor } from "../utils/getSegmentLabelColor"
import { playHeroMotion, playSavePulse } from "../utils/wheelMotion"
import {
  colorAtSegmentIndex,
  leafAtSegmentIndex,
  segmentRowOffset,
} from "../utils/wheelSegmentMath"

const ROW_HEIGHT = 48 // heading preset line height
const LABEL_MIN_FONT_SCALE = 0.8
const GO_DEEPER_ICON_SIZE = 20

const AnimatedImage = Animated.createAnimatedComponent(Image)

interface FlavorHeroProps {
  items: FlavorNode[]
  rotation: SharedValue<number>
  wheelOpacity: SharedValue<number>
  node: FlavorNode | null
  pathDepth: number
  isLeaf: boolean
  isDragging: SharedValue<boolean>
  activeIndex: SharedValue<number>
  settledIndex: SharedValue<number>
  savePulse: number
  onGoDeeper: () => void
  onSave: () => void
}

function isInteractionBlocked(
  isDragging: SharedValue<boolean>,
  activeIndex: SharedValue<number>,
  settledIndex: SharedValue<number>,
) {
  "worklet"
  return isDragging.get() || activeIndex.get() !== settledIndex.get()
}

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
  activeIndex,
  settledIndex,
  savePulse,
  onGoDeeper,
  onSave,
}: FlavorHeroProps) {
  const { themed, theme } = useAppTheme()
  const disabledButtonBg = theme.colors.palette.neutral200
  const disabledButtonBorder = theme.colors.border
  const disabledButtonText = theme.colors.textDim
  const translateY = useSharedValue(0)
  const nameScale = useSharedValue(1)
  const skipPathEnter = useRef(true)

  useEffect(() => {
    if (!node) return
    if (skipPathEnter.current) {
      skipPathEnter.current = false
      return
    }
    playHeroMotion(translateY)
    // pathDepth only — the drum picker tracks rotation; replay enter motion on drill/back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathDepth])

  useEffect(() => {
    if (savePulse > 0) playSavePulse(nameScale)
  }, [savePulse, nameScale])

  const containerStyle = useAnimatedStyle(() => ({
    opacity: wheelOpacity.get() * (isDragging.get() ? 0.55 : 1),
    transform: [{ translateY: translateY.get() }],
  }))

  const nameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: nameScale.get() }],
  }))

  const segmentColors = useMemo(() => items.map((item) => item.color), [items])
  const segmentIsLeaf = useMemo(() => items.map((item) => !item.children?.length), [items])
  const primaryTextColors = useMemo(
    () => items.map((item) => getSegmentLabelColor(item.color, true, wheelReadableText)),
    [items],
  )

  const primaryButtonStyle = useAnimatedStyle(() => {
    const leaf = leafAtSegmentIndex(segmentIsLeaf, activeIndex.get())
    if (leaf) {
      return {
        backgroundColor: disabledButtonBg,
        borderColor: disabledButtonBorder,
        borderWidth: 1,
        opacity: 0.6,
      }
    }
    return {
      backgroundColor: colorAtSegmentIndex(segmentColors, activeIndex.get()),
      borderWidth: 0,
      opacity: 1,
    }
  }, [disabledButtonBg, disabledButtonBorder, segmentColors, segmentIsLeaf])

  const primaryButtonTextStyle = useAnimatedStyle(() => {
    if (leafAtSegmentIndex(segmentIsLeaf, activeIndex.get())) {
      return { color: disabledButtonText }
    }
    return { color: colorAtSegmentIndex(primaryTextColors, activeIndex.get()) }
  }, [disabledButtonText, primaryTextColors, segmentIsLeaf])

  const primaryButtonIconStyle = useAnimatedStyle(() => {
    if (leafAtSegmentIndex(segmentIsLeaf, activeIndex.get())) {
      return { tintColor: disabledButtonText }
    }
    return { tintColor: colorAtSegmentIndex(primaryTextColors, activeIndex.get()) }
  }, [disabledButtonText, primaryTextColors, segmentIsLeaf])

  const actionButtonProps = useAnimatedProps(() => ({
    disabled: isInteractionBlocked(isDragging, activeIndex, settledIndex),
  }))

  const goDeeperButtonProps = useAnimatedProps(() => ({
    disabled:
      leafAtSegmentIndex(segmentIsLeaf, activeIndex.get()) ||
      isInteractionBlocked(isDragging, activeIndex, settledIndex),
  }))

  if (!node || items.length === 0) return null

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Text
        tx={getDepthLabelTx(pathDepth, isLeaf)}
        size="xs"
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

      <Button
        preset="primary"
        accessibilityState={{ disabled: isLeaf }}
        animatedStyle={primaryButtonStyle}
        animatedTextStyle={primaryButtonTextStyle}
        animatedProps={goDeeperButtonProps}
        onPress={onGoDeeper}
        text={translate("wheelScreen:goDeeper")}
        RightAccessory={(props) => (
          <AnimatedImage
            source={iconRegistry.caretRight}
            style={[props.style, styles.goDeeperIcon, primaryButtonIconStyle]}
          />
        )}
      />

      <Button
        preset="secondary"
        animatedProps={actionButtonProps}
        onPress={onSave}
        text={translate("wheelScreen:saveToSession")}
      />
    </Animated.View>
  )
}

const $depthLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  letterSpacing: 0.6,
  textAlign: "right",
  textTransform: "uppercase",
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
  goDeeperIcon: {
    height: GO_DEEPER_ICON_SIZE,
    resizeMode: "contain",
    width: GO_DEEPER_ICON_SIZE,
  },
  pickerWindow: {
    alignSelf: "stretch",
    height: ROW_HEIGHT,
    overflow: "hidden",
    position: "relative",
  },
})
