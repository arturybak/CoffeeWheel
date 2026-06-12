import { ReactNode } from "react"
import { StyleSheet, View, type ViewStyle } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { SafeAreaView } from "react-native-screens/experimental"

import { AppHeader } from "@/components/AppHeader"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

interface TabScreenLayoutProps {
  children: ReactNode
  /** Replaces the default logo header — used by Wheel to merge path chrome. */
  topChrome?: ReactNode
}

export function TabScreenLayout({ children, topChrome }: TabScreenLayoutProps) {
  const insets = useSafeAreaInsets()
  const { themed } = useAppTheme()

  return (
    <View style={themed($root)}>
      <View style={{ paddingTop: insets.top }}>{topChrome ?? <AppHeader />}</View>
      <SafeAreaView style={styles.content} edges={{ bottom: true }}>
        {children}
      </SafeAreaView>
    </View>
  )
}

const $root: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.background,
  flex: 1,
})

const styles = StyleSheet.create({
  content: {
    flex: 1,
    minHeight: 0,
  },
})
