import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"
import { LinearGradient } from "expo-linear-gradient"

import type { FlavorNode } from "@/data/flavorWheel"
import { useAppTheme } from "@/theme/context"

import {
  PATH_GRADIENT_TRACK_HEIGHT,
  PATH_GRADIENT_TRACK_RADIUS,
} from "../constants/pathGradientTrack"
import { buildPathGradientColors } from "../utils/buildPathGradientColors"

interface PathGradientTrackProps {
  nodes: FlavorNode[]
  style?: StyleProp<ViewStyle>
}

export function PathGradientTrack({ nodes, style }: PathGradientTrackProps) {
  const { theme } = useAppTheme()
  const colors = buildPathGradientColors(nodes, theme.colors.pathTrack)

  return (
    <View style={[styles.wrap, style]}>
      <LinearGradient
        colors={colors}
        end={{ x: 1, y: 0.5 }}
        start={{ x: 0, y: 0.5 }}
        style={styles.gradient}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: PATH_GRADIENT_TRACK_RADIUS,
    height: PATH_GRADIENT_TRACK_HEIGHT,
    width: "100%",
  },
  wrap: {
    flex: 1,
  },
})
