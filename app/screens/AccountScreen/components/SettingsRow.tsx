import { ReactNode } from "react"
import { Pressable, StyleSheet, TextStyle, View, ViewStyle } from "react-native"

import { Icon } from "@/components/Icon"
import { Text } from "@/components/Text"
import type { TxKeyPath } from "@/i18n"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"
import { haptic } from "@/utils/haptics"

interface SettingsRowProps {
  labelTx: TxKeyPath
  detail?: string
  detailTx?: TxKeyPath
  disabled?: boolean
  showChevron?: boolean
  isLast?: boolean
  onPress?: () => void
  RightComponent?: ReactNode
}

export function SettingsRow({
  labelTx,
  detail,
  detailTx,
  disabled = false,
  showChevron = false,
  isLast = false,
  onPress,
  RightComponent,
}: SettingsRowProps) {
  const { themed, theme } = useAppTheme()
  const interactive = !disabled && onPress != null

  const content = (
    <>
      <Text
        tx={labelTx}
        size="sm"
        style={themed([$label, disabled && $labelDisabled])}
        numberOfLines={1}
      />
      <View style={styles.trailing}>
        {RightComponent}
        {detailTx != null && (
          <Text tx={detailTx} size="xs" style={themed($detail)} numberOfLines={1} />
        )}
        {detail != null && (
          <Text text={detail} size="xs" style={themed($detail)} numberOfLines={1} />
        )}
        {showChevron && !disabled && (
          <Icon icon="caretRight" size={16} color={theme.colors.textDim} />
        )}
      </View>
    </>
  )

  if (!interactive) {
    return (
      <View style={[themed($row), !isLast && themed($rowBorder), disabled && styles.disabled]}>
        {content}
      </View>
    )
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        haptic.snap()
        onPress()
      }}
      style={({ pressed }) => [
        themed($row),
        !isLast && themed($rowBorder),
        pressed && themed($rowPressed),
      ]}
    >
      {content}
    </Pressable>
  )
}

const $row: ThemedStyle<ViewStyle> = () => ({
  alignItems: "center",
  flexDirection: "row",
  justifyContent: "space-between",
  minHeight: 48,
  paddingHorizontal: spacing.md,
  paddingVertical: spacing.sm,
})

const $rowBorder: ThemedStyle<ViewStyle> = (theme) => ({
  borderBottomColor: theme.colors.separator,
  borderBottomWidth: StyleSheet.hairlineWidth,
})

const $rowPressed: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.isDark ? theme.colors.palette.neutral400 : theme.colors.palette.neutral200,
})

const $label: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
  flex: 1,
  marginRight: spacing.sm,
})

const $labelDisabled: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const $detail: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  flexShrink: 1,
  marginRight: spacing.xxs,
  textAlign: "right",
})

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.55,
  },
  trailing: {
    alignItems: "center",
    flexDirection: "row",
    flexShrink: 0,
    gap: spacing.xxs,
    maxWidth: "50%",
  },
})
