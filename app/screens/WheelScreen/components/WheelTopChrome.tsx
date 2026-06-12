import { StyleSheet, View } from "react-native"
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated"

import { AppWordmark, TAB_HEADER_HEIGHT } from "@/components/AppWordmark"
import { Header } from "@/components/Header"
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
      <Animated.View style={fadeStyle}>
        <Header
          safeAreaEdges={[]}
          titleMode="flex"
          style={styles.header}
          LeftActionComponent={<AppWordmark />}
          RightActionComponent={
            <View style={styles.rightSlot}>
              {hasLastSession(lastSession) ? (
                <LastSessionInline session={lastSession} />
              ) : (
                <IdleWheelHint />
              )}
            </View>
          }
        />
      </Animated.View>
    )
  }

  return (
    <Animated.View style={fadeStyle}>
      <View style={styles.drillHeader}>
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
        <PathGradientTrack nodes={path} style={styles.drillTrack} />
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
  drillHeader: {
    alignItems: "center",
    flexDirection: "row",
    minHeight: TAB_HEADER_HEIGHT,
    paddingHorizontal: spacing.md,
  },
  drillTrack: {
    flex: 1,
    minWidth: 0,
  },
  header: {
    height: TAB_HEADER_HEIGHT,
  },
  labelRow: {
    marginTop: spacing.xxs,
    paddingLeft: spacing.md + BACK_ICON_SIZE + spacing.xs + 2,
  },
  rightSlot: {
    flex: 1,
    minWidth: 0,
    paddingRight: spacing.md,
  },
})
