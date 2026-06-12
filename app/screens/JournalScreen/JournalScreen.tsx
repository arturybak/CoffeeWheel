import { StyleSheet, TextStyle } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

export function JournalScreen() {
  const { themed } = useAppTheme()

  return (
    <TabScreenLayout contentContainerStyle={styles.content}>
      <Text tx="journalScreen:placeholder" size="sm" style={themed($placeholder)} />
    </TabScreenLayout>
  )
}

const $placeholder: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  textAlign: "center",
})

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
})
