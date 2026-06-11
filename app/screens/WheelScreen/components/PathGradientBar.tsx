import { StyleSheet, TextStyle, View } from "react-native"
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated"

import { PressableIcon } from "@/components/Icon"
import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

import { FlavorPathLabels } from "./FlavorPathLabels"
import { PathGradientTrack } from "./PathGradientTrack"
import { WHEEL_CONFIG } from "../constants/layout"

interface PathGradientBarProps {
  path: FlavorNode[]
  wheelOpacity: SharedValue<number>
  onPopPathLevel: () => void
  onNavigateTo: (index: number) => void
}

const BACK_ICON_SIZE = 22

export function PathGradientBar({
  path,
  wheelOpacity,
  onPopPathLevel,
  onNavigateTo,
}: PathGradientBarProps) {
  const { themed, theme } = useAppTheme()
  const isEmpty = path.length === 0

  const fadeStyle = useAnimatedStyle(() => ({ opacity: wheelOpacity.get() }))

  return (
    <Animated.View style={[isEmpty ? styles.emptyContainer : styles.container, fadeStyle]}>
      {isEmpty ? (
        <>
          <Text tx="wheelScreen:title" preset="bold" style={themed($title)} />
          <Text tx="wheelScreen:subtitle" size="xxs" style={[themed($subtitle), styles.subtitle]} />
        </>
      ) : (
        <>
          <View style={styles.barRow}>
            <PressableIcon
              accessibilityLabel={translate("common:back")}
              accessibilityRole="button"
              color={theme.colors.textDim}
              containerStyle={styles.backButton}
              hitSlop={spacing.xs}
              icon="back"
              onPress={onPopPathLevel}
              size={BACK_ICON_SIZE}
            />
            <PathGradientTrack nodes={path} />
          </View>

          <View style={styles.labelRow}>
            <FlavorPathLabels nodes={path} onSegmentPress={onNavigateTo} />
          </View>
        </>
      )}
    </Animated.View>
  )
}

const $title: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const $subtitle: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const styles = StyleSheet.create({
  backButton: {
    marginRight: spacing.xs,
  },
  barRow: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: spacing.xs,
  },
  container: {
    paddingBottom: spacing.xs,
    paddingHorizontal: spacing.lg,
  },
  emptyContainer: {
    justifyContent: "center",
    minHeight: WHEEL_CONFIG.pathBarHeight,
    paddingHorizontal: spacing.lg,
  },
  labelRow: {
    paddingLeft: BACK_ICON_SIZE + spacing.xs + 2,
  },
  subtitle: {
    marginTop: spacing.xxs,
  },
})
