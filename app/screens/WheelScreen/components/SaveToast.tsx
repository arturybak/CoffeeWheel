import { StyleSheet, TextStyle, ViewStyle } from "react-native"
import Animated, { FadeInDown, FadeOut } from "react-native-reanimated"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

import { MOTION } from "../constants/motion"

interface SaveToastProps {
  message: string | null
  bottomInset: number
}

export function SaveToast({ message, bottomInset }: SaveToastProps) {
  const { themed } = useAppTheme()

  if (!message) return null

  return (
    <Animated.View
      entering={FadeInDown.duration(MOTION.heroEnterMs)}
      exiting={FadeOut.duration(MOTION.transitionOutMs)}
      pointerEvents="none"
      style={[styles.wrapper, { bottom: bottomInset + spacing.md }, themed($toast)]}
    >
      <Text
        tx="wheelScreen:savedToast"
        txOptions={{ path: message }}
        size="xs"
        weight="medium"
        style={themed($toastText)}
      />
    </Animated.View>
  )
}

const $toast: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.palette.neutral800,
  shadowColor: theme.colors.palette.neutral900,
})

const $toastText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
})

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: "center",
    borderRadius: spacing.sm,
    elevation: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    position: "absolute",
    shadowOffset: { width: 0, height: spacing.xxs },
    shadowOpacity: 0.14,
    shadowRadius: spacing.sm,
    zIndex: 20,
  },
})
