import { LayoutChangeEvent, Pressable, StyleSheet, TextStyle, View } from "react-native"
import { darken } from "polished"
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated"

import { PressableIcon } from "@/components/Icon"
import { Text } from "@/components/Text"
import type { Cup } from "@/features/tasting"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

// ponytail: one knob for chip label contrast; bump if a pale accent still washes out.
const CHIP_TEXT_DARKEN = 0.25
const CHIP_TINT_ALPHA = "1A" // ~10%
const CHIP_RADIUS = 10
const REMOVE_ICON_SIZE = 14

interface CupNotesDrawerProps {
  /** Shared 0→1 expand progress owned by CupNotes (drives caret + height together). */
  progress: SharedValue<number>
  cup: Cup
  onRemove: (index: number) => void
  onDiscard: () => void
}

/**
 * Cup notes body — full-width chips + Clear. Height expands so Save below rides with it.
 * Content is position:absolute for measure while the shell height is clipped by progress.
 */
export function CupNotesDrawer({ progress, cup, onRemove, onDiscard }: CupNotesDrawerProps) {
  const { themed, theme } = useAppTheme()
  const measuredH = useSharedValue(0)

  const shellStyle = useAnimatedStyle(() => ({
    height: progress.get() * measuredH.get(),
    opacity: progress.get(),
    overflow: "hidden" as const,
  }))

  const onContentLayout = (event: LayoutChangeEvent) => {
    const next = event.nativeEvent.layout.height
    if (next <= 0 || Math.abs(measuredH.get() - next) < 0.5) return
    measuredH.set(next)
  }

  return (
    <Animated.View style={shellStyle}>
      <View style={styles.body} onLayout={onContentLayout}>
        <View style={styles.list}>
          {cup.paths.map((path, index) => {
            const leaf = path.nodes.at(-1)
            const accent = leaf?.color ?? theme.colors.text
            const ink = darken(CHIP_TEXT_DARKEN, accent)
            return (
              <View
                key={`${path.summary}-${index}`}
                style={[styles.chip, { backgroundColor: `${accent}${CHIP_TINT_ALPHA}` }]}
              >
                <Text
                  text={leaf?.label ?? path.summary}
                  size="xxs"
                  weight="medium"
                  style={[styles.chipLabel, { color: ink }]}
                  numberOfLines={1}
                />
                <PressableIcon
                  accessibilityLabel={translate("wheelScreen:removeNote")}
                  accessibilityRole="button"
                  color={ink}
                  hitSlop={spacing.xs}
                  icon="x"
                  onPress={() => onRemove(index)}
                  size={REMOVE_ICON_SIZE}
                />
              </View>
            )
          })}
        </View>

        <Pressable
          accessibilityLabel={translate("wheelScreen:discardCup")}
          accessibilityRole="button"
          hitSlop={spacing.xs}
          onPress={onDiscard}
          style={styles.clearHit}
        >
          <Text tx="wheelScreen:clear" size="xxs" weight="medium" style={themed($clearLabel)} />
        </Pressable>
      </View>
    </Animated.View>
  )
}

const $clearLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  textAlign: "right",
})

const styles = StyleSheet.create({
  body: {
    gap: spacing.sm,
    left: 0,
    paddingBottom: spacing.xs,
    paddingHorizontal: spacing.xs,
    paddingTop: spacing.xs,
    position: "absolute",
    right: 0,
    top: 0,
  },
  chip: {
    alignItems: "center",
    alignSelf: "stretch",
    borderRadius: CHIP_RADIUS,
    flexDirection: "row",
    gap: spacing.xxs,
    justifyContent: "space-between",
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs,
  },
  chipLabel: {
    flex: 1,
  },
  clearHit: {
    alignSelf: "flex-end",
    paddingTop: spacing.xxs,
    paddingVertical: spacing.xxxs,
  },
  list: {
    gap: spacing.xxs,
  },
})
