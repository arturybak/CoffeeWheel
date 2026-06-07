import { Pressable, StyleSheet, TextStyle, View } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"

import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

import { WHEEL_CONFIG } from "../constants/layout"
import { buildPathGradientColors } from "../utils/buildPathGradientColors"

interface PathGradientBarProps {
  path: FlavorNode[]
  onNavigateBack: (index: number) => void
}

export function PathGradientBar({ path, onNavigateBack }: PathGradientBarProps) {
  const { themed, theme } = useAppTheme()
  const gradientColors = buildPathGradientColors(path, theme.colors.pathTrack)

  if (path.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text tx="wheelScreen:title" preset="bold" style={themed($title)} />
        <Text tx="wheelScreen:subtitle" size="xxs" style={[themed($subtitle), styles.subtitle]} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(160)}>
        <LinearGradient
          colors={gradientColors}
          end={{ x: 1, y: 0.5 }}
          start={{ x: 0, y: 0.5 }}
          style={styles.gradientTrack}
        />
      </Animated.View>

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
    </View>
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

const styles = StyleSheet.create({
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
  labelPressable: {
    alignItems: "center",
    flexDirection: "row",
  },
  labelRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
  },
  labelSegment: {
    alignItems: "center",
    flexDirection: "row",
  },
  subtitle: {
    marginTop: spacing.xxs,
  },
})
