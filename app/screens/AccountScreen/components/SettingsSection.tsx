import { ReactNode } from "react"
import { StyleSheet, TextStyle, View, ViewStyle } from "react-native"

import { Text } from "@/components/Text"
import type { TxKeyPath } from "@/i18n"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

interface SettingsSectionProps {
  titleTx: TxKeyPath
  children: ReactNode
}

export function SettingsSection({ titleTx, children }: SettingsSectionProps) {
  const { themed } = useAppTheme()

  return (
    <View style={styles.section}>
      <Text tx={titleTx} size="xxs" weight="medium" style={themed($sectionTitle)} />
      <View style={themed($card)}>{children}</View>
    </View>
  )
}

const $sectionTitle: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  letterSpacing: 0.6,
  marginBottom: spacing.xs,
  marginLeft: spacing.xxs,
  textTransform: "uppercase",
})

const $card: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.isDark ? theme.colors.palette.neutral300 : theme.colors.palette.neutral100,
  borderColor: theme.colors.separator,
  borderRadius: spacing.sm,
  borderWidth: StyleSheet.hairlineWidth,
  overflow: "hidden",
})

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
  },
})
