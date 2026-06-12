import { ReactNode } from "react"
import { StyleProp, StyleSheet, TextStyle, View, ViewStyle } from "react-native"

import { CoffeeCupIcon } from "@/components/CoffeeCupIcon"
import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

/** Main header row height — safe area is applied by TabScreenLayout. */
export const APP_HEADER_CONTENT_HEIGHT = 36

export interface AppHeaderProps {
  left?: ReactNode
  title?: ReactNode
  right?: ReactNode
  /** Rows below the main bar — e.g. wheel path labels. */
  children?: ReactNode
  style?: StyleProp<ViewStyle>
}

export function AppHeader({ left, title, right, children, style }: AppHeaderProps) {
  const compact = title != null || children != null
  const grows = left != null || title != null

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.row, !compact && styles.rowTall, right != null && styles.rowSpaced]}>
        <Slot style={styles.left}>{left}</Slot>
        <View style={[styles.titleSlot, grows && styles.titleSlotGrow]}>
          {title ?? <AppWordmark />}
        </View>
        <Slot style={styles.right}>{right}</Slot>
      </View>
      {children}
    </View>
  )
}

function Slot({ children, style }: { children?: ReactNode; style?: ViewStyle }) {
  if (children == null) return null
  return <View style={style}>{children}</View>
}

function AppWordmark() {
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
  container: {
    paddingHorizontal: spacing.md,
  },
  left: {
    flexShrink: 0,
  },
  right: {
    flex: 1,
    minWidth: 0,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
  },
  rowSpaced: {
    justifyContent: "space-between",
  },
  rowTall: {
    minHeight: APP_HEADER_CONTENT_HEIGHT,
  },
  titleSlot: {
    flexDirection: "row",
    minWidth: 0,
  },
  titleSlotGrow: {
    flex: 1,
  },
  wordmarkIcon: {
    marginRight: spacing.xs,
  },
  wordmarkRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  wordmarkTextRow: {
    alignItems: "baseline",
    flexDirection: "row",
    gap: spacing.xxs,
  },
})
