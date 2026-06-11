import { StyleSheet, TextStyle, View, type ViewStyle } from "react-native"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

import { PathGradientTrack } from "./PathGradientTrack"
import { PathGradientTrackPlaceholder } from "./PathGradientTrackPlaceholder"
import { SavedSession } from "../hooks/usePracticeSession"

interface SessionStripProps {
  session: SavedSession | null
  bottomInset: number
}

export function SessionStrip({ session, bottomInset }: SessionStripProps) {
  const { themed } = useAppTheme()
  const pathNodes = session?.path.nodes
  const finalNode = pathNodes?.at(-1)
  const isPlaceholder = finalNode === undefined

  return (
    <View style={[styles.container, { paddingBottom: bottomInset + spacing.sm }, themed($surface)]}>
      <Text
        tx="wheelScreen:lastSession"
        size="xxs"
        weight="medium"
        style={[themed($heading), isPlaceholder && themed($headingPlaceholder)]}
      />
      <View style={themed($separator)} />
      <View style={styles.barRow}>
        {pathNodes && finalNode ? (
          <PathGradientTrack nodes={pathNodes} />
        ) : (
          <PathGradientTrackPlaceholder />
        )}
        <Text
          text={isPlaceholder ? "—" : finalNode.label}
          preset="bold"
          style={[
            styles.finalLabel,
            isPlaceholder ? themed($placeholderLabel) : { color: finalNode.color },
          ]}
          numberOfLines={1}
        />
      </View>
    </View>
  )
}

const $surface: ThemedStyle<ViewStyle> = (theme) => ({
  borderTopColor: theme.colors.separator,
  borderTopWidth: StyleSheet.hairlineWidth,
})

const $heading: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  letterSpacing: 0.6,
  textTransform: "uppercase",
})

const $headingPlaceholder: ThemedStyle<TextStyle> = () => ({
  opacity: 0.65,
})

const $separator: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.separator,
  height: StyleSheet.hairlineWidth,
  marginBottom: spacing.sm,
  marginTop: spacing.xs,
})

const $placeholderLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.border,
})

const styles = StyleSheet.create({
  barRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md,
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  finalLabel: {
    flexShrink: 0,
    maxWidth: "38%",
    textAlign: "right",
  },
})
