import type { ReactNode } from "react"
import {
  Pressable,
  type PressableProps,
  StyleSheet,
  type TextStyle,
  type ViewStyle,
} from "react-native"
import Animated, {
  type AnimatedProps,
  type AnimatedStyle,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated"

import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"
import { typography } from "@/theme/typography"

import { springUi } from "../utils/wheelMotion"

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

type ButtonVariant = "primary" | "secondary"

type VariantStyles = {
  container?: ViewStyle
  themedContainer?: ThemedStyle<ViewStyle>
  themedLabel?: ThemedStyle<TextStyle>
}

export type ButtonProps = Omit<PressableProps, "style" | "children"> & {
  variant: ButtonVariant
  children: ReactNode
  animatedProps?: AnimatedProps<PressableProps>
  pressScale?: SharedValue<number>
  style?: AnimatedStyle<ViewStyle>
  textStyle?: AnimatedStyle<TextStyle>
}

const $secondaryBorder: ThemedStyle<ViewStyle> = (theme) => ({
  borderColor: theme.colors.border,
})

const $secondaryLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    alignSelf: "stretch",
    borderRadius: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  label: {
    fontFamily: typography.primary.semiBold,
    fontSize: 16,
    lineHeight: 24,
  },
  secondary: {
    borderWidth: 1,
  },
})

const variants: Record<ButtonVariant, VariantStyles> = {
  primary: {},
  secondary: {
    container: styles.secondary,
    themedContainer: $secondaryBorder,
    themedLabel: $secondaryLabel,
  },
}

export function Button({
  variant,
  children,
  animatedProps,
  style,
  textStyle,
  ...rest
}: ButtonProps) {
  const { themed } = useAppTheme()
  const pressScale = useSharedValue(1)

  const v = variants[variant]

  const pressScaleStyle = useAnimatedStyle(() => ({
    transform: pressScale ? [{ scale: pressScale.get() }] : [],
  }))

  return (
    <AnimatedPressable
      {...rest}
      animatedProps={animatedProps}
      onPressIn={() => springUi(pressScale, 0.98)}
      onPressOut={() => springUi(pressScale, 1)}
      style={[
        styles.button,
        v.container,
        v.themedContainer && themed(v.themedContainer),
        pressScale && pressScaleStyle,
        style,
      ]}
    >
      <Animated.Text style={[styles.label, v.themedLabel && themed(v.themedLabel), textStyle]}>
        {children}
      </Animated.Text>
    </AnimatedPressable>
  )
}
