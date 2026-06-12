import { StyleSheet, View } from "react-native"
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated"

import { AppWordmark } from "@/components/AppWordmark"
import { PressableIcon } from "@/components/Icon"
import type { FlavorNode } from "@/data/flavorWheel"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"

import { FlavorPathLabels } from "./FlavorPathLabels"
import { PathGradientTrack } from "./PathGradientTrack"
import { hasLastSession, IdleWheelHint, LastSessionInline } from "./SessionStrip"
import type { SavedSession } from "../hooks/usePracticeSession"

interface WheelTopChromeProps {
  path: FlavorNode[]
  wheelOpacity: SharedValue<number>
  lastSession: SavedSession | null
  onPopPathLevel: () => void
  onNavigateTo: (index: number) => void
}

const BACK_ICON_SIZE = 20

export function WheelTopChrome({
  path,
  wheelOpacity,
  lastSession,
  onPopPathLevel,
  onNavigateTo,
}: WheelTopChromeProps) {
  const { theme } = useAppTheme()
  const isIdle = path.length === 0
  const fadeStyle = useAnimatedStyle(() => ({ opacity: wheelOpacity.get() }))

  if (isIdle) {
    return (
      <View style={styles.chrome}>
        <View style={styles.idleRow}>
          <AppWordmark />
          {hasLastSession(lastSession) ? (
            <LastSessionInline session={lastSession} />
          ) : (
            <IdleWheelHint />
          )}
        </View>
      </View>
    )
  }

  return (
    <Animated.View style={[styles.chrome, fadeStyle]}>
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
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  backButton: {
    marginRight: spacing.xs,
  },
  barRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  chrome: {
    paddingBottom: spacing.xs,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxs,
  },
  idleRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 36,
  },
  labelRow: {
    marginTop: spacing.xxs,
    paddingLeft: BACK_ICON_SIZE + spacing.xs + 2,
  },
})
