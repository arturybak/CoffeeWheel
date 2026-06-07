import { useEffect } from "react"
import { Pressable, StyleSheet, TextStyle, ViewStyle } from "react-native"
import { readableColor } from "polished"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated"

import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import type { TxKeyPath } from "@/i18n"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"
import { wheelReadableText } from "@/theme/wheelContrast"

import { SCREEN, WHEEL_CONFIG } from "../constants/layout"
import { MOTION } from "../constants/motion"

interface FlavorHeroProps {
  node: FlavorNode | null
  pathDepth: number
  isLeaf: boolean
  isDragging: boolean
  onGoDeeper: () => void
  onSave: () => void
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

function getDepthLabelTx(pathDepth: number, isLeaf: boolean): TxKeyPath {
  if (isLeaf) return "wheelScreen:depthSpecific"
  if (pathDepth <= 1) return "wheelScreen:depthBroad"
  return "wheelScreen:depthNarrowing"
}

export function FlavorHero({
  node,
  pathDepth,
  isLeaf,
  isDragging,
  onGoDeeper,
  onSave,
}: FlavorHeroProps) {
  const { themed } = useAppTheme()
  const opacity = useSharedValue(0)
  const translateY = useSharedValue<number>(spacing.sm)
  const primaryScale = useSharedValue(1)

  useEffect(() => {
    if (!node) return
    opacity.set(withTiming(1, { duration: MOTION.heroEnterMs }))
    translateY.set(withSpring(0, MOTION.spring))
  }, [node?.id, opacity, translateY, node])

  useEffect(() => {
    opacity.set(withTiming(isDragging ? 0.35 : 1, { duration: 120 }))
  }, [isDragging, opacity])

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ translateY: translateY.get() }],
  }))

  const primaryStyle = useAnimatedStyle(() => ({
    transform: [{ scale: primaryScale.get() }],
  }))

  if (!node) return null

  const primaryButtonTextColor = readableColor(
    node.color,
    wheelReadableText.light,
    wheelReadableText.dark,
  )

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Text
        tx={getDepthLabelTx(pathDepth, isLeaf)}
        size="xxs"
        weight="medium"
        style={themed($depthLabel)}
      />

      <Text
        text={node.label}
        preset="heading"
        style={[styles.flavorName, { color: node.color }]}
        numberOfLines={3}
      />

      {!isLeaf && (
        <AnimatedPressable
          style={[styles.primaryButton, { backgroundColor: node.color }, primaryStyle]}
          onPress={onGoDeeper}
          onPressIn={() => primaryScale.set(withSpring(0.96, MOTION.spring))}
          onPressOut={() => primaryScale.set(withSpring(1, MOTION.spring))}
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
    alignSelf: "flex-end",
    gap: spacing.md,
    maxWidth: SCREEN.width - WHEEL_CONFIG.heroMinLeft - WHEEL_CONFIG.heroPaddingH,
  },
  flavorName: {
    textAlign: "right",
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
