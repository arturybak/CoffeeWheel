import { ReactNode, useRef } from "react"
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"
import { useScrollToTop } from "@react-navigation/native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { SafeAreaView } from "react-native-screens/experimental"

import { AppWordmark, TAB_HEADER_HEIGHT } from "@/components/AppWordmark"
import { Header } from "@/components/Header"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

export interface TabScreenLayoutProps {
  children: ReactNode
  contentContainerStyle?: StyleProp<ViewStyle>
  scroll?: boolean
  /** Replaces the default logo header — used by Wheel to merge path chrome. */
  topChrome?: ReactNode
}

export function TabScreenLayout({
  children,
  topChrome,
  scroll,
  contentContainerStyle,
}: TabScreenLayoutProps) {
  const insets = useSafeAreaInsets()
  const { themed } = useAppTheme()
  const scrollRef = useRef<ScrollView>(null)

  useScrollToTop(scrollRef)

  return (
    <View style={themed($root)}>
      <View style={{ paddingTop: insets.top }}>
        {topChrome ?? (
          <Header
            safeAreaEdges={[]}
            titleMode="flex"
            style={styles.header}
            LeftActionComponent={<AppWordmark />}
          />
        )}
      </View>
      <SafeAreaView style={styles.content} edges={{ bottom: true }}>
        {scroll ? (
          <ScrollView
            ref={scrollRef}
            style={styles.content}
            contentContainerStyle={contentContainerStyle}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.content, contentContainerStyle]}>{children}</View>
        )}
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
  header: {
    height: TAB_HEADER_HEIGHT,
  },
})
