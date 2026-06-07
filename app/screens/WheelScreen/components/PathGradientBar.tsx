import { Pressable, StyleSheet, TextStyle, View } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import Animated, { type SharedValue, useAnimatedStyle } from "react-native-reanimated"

import { PressableIcon } from "@/components/Icon"
import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

import { WHEEL_CONFIG } from "../constants/layout"
import { buildPathGradientColors } from "../utils/buildPathGradientColors"

interface PathGradientBarProps {
  path: FlavorNode[]
  wheelOpacity: SharedValue<number>
  onNavigateBack: (index: number) => void
}

export function PathGradientBar({ path, wheelOpacity, onNavigateBack }: PathGradientBarProps) {
  const { themed, theme } = useAppTheme()
  const isEmpty = path.length === 0
  const gradientColors = buildPathGradientColors(path, theme.colors.pathTrack)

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
              onPress={() => onNavigateBack(path.length - 2)}
              size={BACK_ICON_SIZE}
            />

            <View style={styles.gradientWrap}>
              <LinearGradient
                colors={gradientColors}
                end={{ x: 1, y: 0.5 }}
                start={{ x: 0, y: 0.5 }}
                style={styles.gradientTrack}
              />
            </View>
          </View>

          <View style={styles.labelRow}>
            {path.map((node, index) => {
              const isLast = index === path.length - 1
              return (
                <View key={node.id} style={styles.labelSegment}>
                  <Pressable
                    disabled={isLast}
                    onPress={() => onNavigateBack(index)}
                    style={styles.labelPressable}
                  >
                    <Text
                      text={node.label}
                      size="xxs"
                      weight="medium"
                      style={[{ color: node.color }, isLast && themed($pathLabelActive)]}
                      numberOfLines={1}
                    />
                  </Pressable>
                  {!isLast && <Text text=" / " size="xxs" style={themed($separator)} />}
                </View>
              )
            })}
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

const $pathLabelActive: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const $separator: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const BACK_ICON_SIZE = 22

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
  gradientTrack: {
    borderRadius: 5,
    height: 10,
  },
  gradientWrap: {
    flex: 1,
  },
  labelPressable: {
    alignItems: "center",
    flexDirection: "row",
  },
  labelRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingLeft: BACK_ICON_SIZE + 10,
  },
  labelSegment: {
    alignItems: "center",
    flexDirection: "row",
  },
  subtitle: {
    marginTop: spacing.xxs,
  },
})
