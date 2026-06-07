import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import {
  PATH_GRADIENT_TRACK_HEIGHT,
  PATH_GRADIENT_TRACK_RADIUS,
} from "../constants/pathGradientTrack"

interface PathGradientTrackPlaceholderProps {
  style?: StyleProp<ViewStyle>
}

export function PathGradientTrackPlaceholder({ style }: PathGradientTrackPlaceholderProps) {
  const { themed } = useAppTheme()

  return (
    <View style={[styles.wrap, style]}>
      <View style={themed($track)} />
    </View>
  )
}

const $track: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.border,
  borderRadius: PATH_GRADIENT_TRACK_RADIUS,
  height: PATH_GRADIENT_TRACK_HEIGHT,
  opacity: 0.55,
})

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
})
