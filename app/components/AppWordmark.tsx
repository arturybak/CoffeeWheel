import { StyleSheet, TextStyle, View } from "react-native"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

export function AppWordmark() {
  const { themed, theme } = useAppTheme()

  return (
    <View style={styles.row}>
      <View style={[styles.accent, { backgroundColor: theme.colors.tint }]} />
      <View style={styles.wordmarkRow}>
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
  accent: {
    borderRadius: 3,
    height: 6,
    marginRight: spacing.xs,
    width: 6,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
  },
  wordmarkRow: {
    alignItems: "baseline",
    flexDirection: "row",
    gap: spacing.xxs,
  },
})
