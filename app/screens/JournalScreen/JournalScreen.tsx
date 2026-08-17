import { FlatList, Pressable, StyleSheet, TextStyle, View } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { Text } from "@/components/Text"
import { useTasting, type Tasting } from "@/features/tasting"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"

export function JournalScreen() {
  const { themed } = useAppTheme()
  const { tastings, deleteTasting } = useTasting()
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
          renderItem={({ item }) => (
            <TastingRow tasting={item} onDelete={() => deleteTasting(item.id)} />
          )}
        />
      )}
    </TabScreenLayout>
  )
}

function TastingRow({ tasting, onDelete }: { tasting: Tasting; onDelete: () => void }) {
  const { themed } = useAppTheme()

  return (
    <View style={styles.row}>
      <View style={styles.paths}>
        {tasting.paths.map((path, index) => {
          const accent = path.nodes.at(-1)?.color
          return (
            <Text
              key={`${path.summary}-${index}`}
              text={path.summary}
              size="sm"
              style={[themed($rowText), accent ? { color: accent } : null]}
              numberOfLines={2}
            />
          )
        })}
      </View>
      <Pressable
        accessibilityLabel={translate("journalScreen:deleteTasting")}
        accessibilityRole="button"
        hitSlop={spacing.xs}
        onPress={onDelete}
      >
        <Text tx="journalScreen:deleteTasting" size="xs" style={themed($delete)} />
      </Pressable>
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

const $delete: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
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
  paths: {
    flex: 1,
    flexShrink: 1,
    gap: spacing.xxs,
  },
  row: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
})
