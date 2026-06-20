import { StyleSheet, TextStyle, View } from "react-native"

import { CoffeeCupIcon } from "@/components/CoffeeCupIcon"
import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

/** Compact tab header row height — top safe area is applied by TabScreenLayout. */
export const TAB_HEADER_HEIGHT = 40

export function AppWordmark() {
  const { themed, theme } = useAppTheme()

  return (
    <View style={styles.wordmarkRow}>
      <CoffeeCupIcon
        color={theme.colors.palette.primary600}
        style={styles.wordmarkIcon}
        size={26}
      />
      <View style={styles.wordmarkTextRow}>
        <Text text="Coffee" weight="medium" size="md" style={themed($wordmark)} />
        <Text text="Wheel" weight="bold" size="md" style={themed($wordmark)} />
      </View>
    </View>
  )
}

const $wordmark: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
  letterSpacing: -0.3,
})

const styles = StyleSheet.create({
  wordmarkIcon: {
    marginRight: spacing.xs,
  },
  wordmarkRow: {
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: spacing.md,
  },
  wordmarkTextRow: {
    alignItems: "baseline",
    flexDirection: "row",
    gap: spacing.xxs,
  },
})
