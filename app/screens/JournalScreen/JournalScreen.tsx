import { FlatList, StyleSheet, TextStyle, View } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { Text } from "@/components/Text"
import { useTasting, type Tasting } from "@/features/tasting"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

export function JournalScreen() {
  const { themed } = useAppTheme()
  const { tastings } = useTasting()
  const newestFirst = [...tastings].reverse()

  return (
    <TabScreenLayout
      contentContainerStyle={newestFirst.length === 0 ? styles.emptyContent : undefined}
    >
      {newestFirst.length === 0 ? (
        <Text tx="journalScreen:placeholder" size="sm" style={themed($placeholder)} />
      ) : (
        <FlatList
          style={styles.listFill}
          data={newestFirst}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <TastingRow tasting={item} />}
        />
      )}
    </TabScreenLayout>
  )
}

function TastingRow({ tasting }: { tasting: Tasting }) {
  const { themed } = useAppTheme()
  const accent = tasting.path.nodes.at(-1)?.color

  return (
    <View style={styles.row}>
      <Text
        text={tasting.path.summary}
        size="sm"
        style={[themed($rowText), accent ? { color: accent } : null]}
        numberOfLines={2}
      />
    </View>
  )
}

const $placeholder: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  textAlign: "center",
})

const $rowText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const styles = StyleSheet.create({
  emptyContent: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  listFill: {
    flex: 1,
  },
  row: {
    paddingVertical: spacing.sm,
  },
})
