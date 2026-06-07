import { StyleSheet, View } from "react-native"
import { LinearGradient } from "expo-linear-gradient"

import { useAppTheme } from "@/theme/context"

import { WHEEL_CONFIG } from "../constants/layout"

export function WheelEdgeFade() {
  const {
    theme: { colors },
  } = useAppTheme()

  return (
    <View pointerEvents="none" style={styles.wrapper}>
      <LinearGradient
        colors={["transparent", colors.background]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.gradient}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  wrapper: {
    bottom: 0,
    position: "absolute",
    right: 0,
    top: 0,
    width: WHEEL_CONFIG.edgeFadeWidth,
    zIndex: 2,
  },
})
