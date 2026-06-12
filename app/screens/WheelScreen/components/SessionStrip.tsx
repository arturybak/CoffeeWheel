import { StyleSheet, TextStyle, View } from "react-native"

import { Text } from "@/components/Text"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

import { PathGradientTrack } from "./PathGradientTrack"
import type { SavedSession } from "../hooks/usePracticeSession"

interface LastSessionInlineProps {
  session: SavedSession
}

/**
 * Compact last-session summary for the idle wheel header.
 * Sits in the top chrome (replacing the subtitle) so the wheel stage stays clear above the tab bar.
 */
export function LastSessionInline({ session }: LastSessionInlineProps) {
  const pathNodes = session.path.nodes
  const finalNode = pathNodes.at(-1)

  if (!finalNode) return null

  const accessibilityLabel = `${translate("wheelScreen:lastSession")}: ${finalNode.label}`

  return (
    <View accessibilityLabel={accessibilityLabel} accessibilityRole="text" style={styles.root}>
      <PathGradientTrack nodes={pathNodes} style={styles.track} />
      <Text
        text={finalNode.label}
        size="xxs"
        weight="semiBold"
        style={[styles.label, { color: finalNode.color }]}
        numberOfLines={1}
      />
    </View>
  )
}

export function hasLastSession(session: SavedSession | null): session is SavedSession {
  return session != null && session.path.nodes.length > 0
}

const $idleHint: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

/** Shown on the idle header when there is no saved session yet. */
export function IdleWheelHint() {
  const { themed } = useAppTheme()

  return <Text tx="wheelScreen:subtitle" size="xxs" style={[themed($idleHint), styles.hint]} />
}

const styles = StyleSheet.create({
  hint: {
    flexShrink: 1,
    marginLeft: spacing.md,
    textAlign: "right",
  },
  label: {
    flexShrink: 0,
    maxWidth: "46%",
    textAlign: "right",
  },
  root: {
    alignItems: "center",
    flexDirection: "row",
    flex: 1,
    flexShrink: 1,
    gap: spacing.sm,
    justifyContent: "flex-end",
    marginLeft: spacing.md,
    minWidth: 0,
  },
  track: {
    flexGrow: 1,
    flexShrink: 1,
    maxWidth: 128,
    minWidth: 56,
  },
})
