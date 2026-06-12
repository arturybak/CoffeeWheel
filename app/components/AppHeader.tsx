import { StyleSheet, View } from "react-native"

import { AppWordmark } from "@/components/AppWordmark"
import { spacing } from "@/theme/spacing"

/** Content height only — safe area is applied by TabScreenLayout. */
export const APP_HEADER_CONTENT_HEIGHT = 36

export function AppHeader() {
  return (
    <View style={styles.container}>
      <AppWordmark />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: APP_HEADER_CONTENT_HEIGHT,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },
})
