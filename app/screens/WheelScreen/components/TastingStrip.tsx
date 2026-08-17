import { StyleSheet, TextStyle, View } from "react-native"

import { Text } from "@/components/Text"
import type { Tasting } from "@/features/tasting"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

import { nodesForLastTastingTrack } from "../utils/buildPathGradientColors"
import { PathGradientTrack } from "./PathGradientTrack"

interface LastTastingInlineProps {
  tasting: Tasting
}

/**
 * Compact last-tasting summary for the idle wheel header.
 * Sits in the top chrome (replacing the subtitle) so the wheel stage stays clear above the tab bar.
 * Single-path tastings show that path's full depth; multi-path tastings show
 * each path's tip color as a signature palette strip.
 */
export function LastTastingInline({ tasting }: LastTastingInlineProps) {
  const nonEmptyPaths = tasting.paths.filter((path) => path.nodes.length > 0)
  const tips = nonEmptyPaths.map((path) => path.nodes.at(-1)!)

  if (tips.length === 0) return null

  const trackNodes = nodesForLastTastingTrack(nonEmptyPaths)
  const lastTip = tips.at(-1)!
  const isSinglePath = nonEmptyPaths.length === 1
  const captionText = isSinglePath
    ? lastTip.label
    : translate("wheelScreen:notesCount", { count: tips.length })
  const accessibilityLabel = `${translate("wheelScreen:lastTasting")}: ${tips
    .map((tip) => tip.label)
    .join(", ")}`

  return (
    <View accessibilityLabel={accessibilityLabel} accessibilityRole="text" style={styles.root}>
      <PathGradientTrack nodes={trackNodes} style={styles.track} />
      <Text
        text={captionText}
        size="xxs"
        weight="semiBold"
        style={[styles.label, { color: lastTip.color }]}
        numberOfLines={1}
      />
    </View>
  )
}

export function hasLastTasting(tasting: Tasting | null): tasting is Tasting {
  return tasting != null && tasting.paths.some((path) => path.nodes.length > 0)
}

const $idleHint: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

/** Shown on the idle header when there is no saved tasting yet. */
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
