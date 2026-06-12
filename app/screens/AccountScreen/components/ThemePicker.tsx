import { useCallback } from "react"
import { Pressable, StyleSheet, TextStyle, View, ViewStyle } from "react-native"

import { Text } from "@/components/Text"
import type { TxKeyPath } from "@/i18n"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemeContextModeT } from "@/theme/types"
import type { ThemedStyle } from "@/theme/types"
import { haptic } from "@/utils/haptics"

const THEME_OPTIONS: { value: ThemeContextModeT; labelTx: TxKeyPath }[] = [
  { value: undefined, labelTx: "accountScreen:appearance.system" },
  { value: "light", labelTx: "accountScreen:appearance.light" },
  { value: "dark", labelTx: "accountScreen:appearance.dark" },
]

export function ThemePicker() {
  const { themePreference, setThemeContextOverride, themed } = useAppTheme()

  const selectTheme = useCallback(
    (value: ThemeContextModeT) => {
      if (value === themePreference) return
      haptic.snap()
      setThemeContextOverride(value)
    },
    [setThemeContextOverride, themePreference],
  )

  return (
    <View style={styles.container}>
      <Text tx="accountScreen:appearance.theme" size="sm" style={themed($label)} />
      <View style={themed($segmentRow)}>
        {THEME_OPTIONS.map((option) => {
          const selected = option.value === themePreference

          return (
            <Pressable
              key={option.labelTx}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => selectTheme(option.value)}
              style={({ pressed }) => [
                styles.segment,
                themed($segment),
                selected && themed($segmentSelected),
                pressed && !selected && themed($segmentPressed),
              ]}
            >
              <Text
                tx={option.labelTx}
                size="xxs"
                weight={selected ? "semiBold" : "medium"}
                style={themed([$segmentLabel, selected && $segmentLabelSelected])}
              />
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const $label: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
  marginBottom: spacing.sm,
})

const $segmentRow: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.isDark ? theme.colors.palette.neutral400 : theme.colors.palette.neutral200,
  borderRadius: spacing.xs,
  flexDirection: "row",
  gap: spacing.xxxs,
  padding: spacing.xxxs,
})

const $segment: ThemedStyle<ViewStyle> = () => ({
  alignItems: "center",
  borderRadius: spacing.xxs + 2,
  flex: 1,
  justifyContent: "center",
  minHeight: 32,
  paddingHorizontal: spacing.xs,
})

const $segmentSelected: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.isDark ? theme.colors.palette.neutral200 : theme.colors.palette.neutral100,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: theme.isDark ? 0 : 0.08,
  shadowRadius: 2,
})

const $segmentPressed: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.isDark ? theme.colors.palette.neutral300 : theme.colors.palette.neutral300,
})

const $segmentLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const $segmentLabelSelected: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  segment: {
    elevation: 0,
  },
})
