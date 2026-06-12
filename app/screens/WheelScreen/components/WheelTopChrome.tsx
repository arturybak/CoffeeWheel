import { StyleSheet, View } from "react-native"
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated"

import { AppHeader } from "@/components/AppHeader"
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

  return (
    <Animated.View style={fadeStyle}>
      <AppHeader
        left={
          isIdle ? undefined : (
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
          )
        }
        title={isIdle ? undefined : <PathGradientTrack nodes={path} />}
        right={
          isIdle ? (
            hasLastSession(lastSession) ? (
              <LastSessionInline session={lastSession} />
            ) : (
              <IdleWheelHint />
            )
          ) : undefined
        }
      >
        {isIdle ? null : (
          <View style={styles.labelRow}>
            <FlavorPathLabels nodes={path} onSegmentPress={onNavigateTo} />
          </View>
        )}
      </AppHeader>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  backButton: {
    marginRight: spacing.xs,
  },
  labelRow: {
    marginTop: spacing.xxs,
    paddingLeft: BACK_ICON_SIZE + spacing.xs + 2,
  },
})
