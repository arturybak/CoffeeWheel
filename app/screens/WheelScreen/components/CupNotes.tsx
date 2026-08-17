import { useEffect } from "react"
import { Pressable, StyleSheet, TextStyle, View, ViewStyle } from "react-native"
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated"

import { Icon } from "@/components/Icon"
import { Text } from "@/components/Text"
import type { Cup } from "@/features/tasting"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { Theme, ThemedStyle } from "@/theme/types"

import { CupNotesDrawer } from "./CupNotesDrawer"

const CARD_RADIUS = 12
const CARET_SIZE = 14
const EXPAND_MS = 220
const TAP_MIN_HEIGHT = 44

interface CupNotesProps {
  cupFull?: boolean
  noteCount: number
  drawerOpen: boolean
  onToggleDrawer: () => void
  onCommit: () => void
  cup: Cup
  onRemove: (index: number) => void
  onDiscard: () => void
}

export function CupNotes({
  cupFull = false,
  noteCount,
  drawerOpen,
  onToggleDrawer,
  onCommit,
  cup,
  onRemove,
  onDiscard,
}: CupNotesProps) {
  const { themed, theme } = useAppTheme()
  const countLabel = translate("wheelScreen:cupWithCount", { count: noteCount })
  const open = useSharedValue(drawerOpen ? 1 : 0)

  useEffect(() => {
    open.set(withTiming(drawerOpen ? 1 : 0, { duration: EXPAND_MS }))
  }, [drawerOpen, open])

  const caretStyle = useAnimatedStyle(() => ({
    // caretRight →; 90° = down (collapsed), 270° = up (expanded)
    transform: [{ rotate: `${90 + open.get() * 180}deg` }],
  }))

  return (
    <View
      style={[styles.root, themed(cupFull ? $rootFull : $rootIdle)]}
      accessibilityRole="summary"
    >
      <Pressable
        accessibilityLabel={countLabel}
        accessibilityRole="button"
        accessibilityState={{ expanded: drawerOpen }}
        accessibilityValue={{ text: String(noteCount) }}
        onPress={onToggleDrawer}
        style={styles.toggleRow}
      >
        <Text
          tx="wheelScreen:cupWithCount"
          txOptions={{ count: noteCount }}
          size="xs"
          weight="medium"
          style={themed($toggleLabel)}
        />
        <Animated.View style={caretStyle}>
          <Icon icon="caretRight" size={CARET_SIZE} color={theme.colors.textDim} />
        </Animated.View>
      </Pressable>

      <CupNotesDrawer progress={open} cup={cup} onRemove={onRemove} onDiscard={onDiscard} />

      <Pressable
        accessibilityLabel={translate("wheelScreen:commitTasting")}
        accessibilityRole="button"
        onPress={onCommit}
        style={[styles.saveFooter, themed($saveFooter)]}
      >
        <Text tx="wheelScreen:save" size="xs" weight="semiBold" style={themed($saveLabel)} />
      </Pressable>
    </View>
  )
}

const $cardElevation = (theme: Theme): ViewStyle => ({
  elevation: 3,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.12,
  shadowRadius: 6,
})

const $rootIdle: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.palette.neutral100,
  borderColor: theme.colors.separator,
  ...$cardElevation(theme),
})

const $rootFull: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.palette.neutral200,
  borderColor: theme.colors.border,
  opacity: 0.85,
  ...$cardElevation(theme),
})

const $toggleLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
  flex: 1,
})

const $saveLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
  textAlign: "center",
})

const $saveFooter: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.tint,
})

const styles = StyleSheet.create({
  root: {
    alignSelf: "stretch",
    borderRadius: CARD_RADIUS,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  saveFooter: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: TAP_MIN_HEIGHT,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  toggleRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs,
    minHeight: TAP_MIN_HEIGHT,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
})
