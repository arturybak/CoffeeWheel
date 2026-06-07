import { useEffect } from "react"
import { Pressable, StyleSheet, TextStyle, ViewStyle } from "react-native"
import { readableColor } from "polished"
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

import { SCREEN, WHEEL_CONFIG } from "../constants/layout"
import { getDepthLabelTx } from "../utils/getDepthLabel"
import { playHeroEnter, playSavePulse, springUi } from "../utils/wheelMotion"

interface FlavorHeroProps {
  node: FlavorNode | null
  pathDepth: number
  isLeaf: boolean
  isDragging: SharedValue<boolean>
  savePulse: number
  onGoDeeper: () => void
  onSave: () => void
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

export function FlavorHero({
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

  useEffect(() => {
    if (!node) return
    playHeroEnter(opacity, translateY)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- pathDepth is the sole trigger
  }, [pathDepth])

  useEffect(() => {
    if (savePulse > 0) playSavePulse(nameScale)
  }, [savePulse, nameScale])

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.get() * (isDragging.get() ? 0.55 : 1),
    transform: [{ translateY: translateY.get() }],
  }))

  const nameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: nameScale.get() }],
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

      <Animated.View style={nameStyle}>
        <Text
          text={node.label}
          preset="heading"
          style={[styles.flavorName, { color: node.color }]}
          numberOfLines={3}
        />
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
