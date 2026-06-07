import { Pressable, StyleSheet, TextStyle, View } from "react-native"

import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

interface FlavorPathLabelsProps {
  nodes: FlavorNode[]
  onSegmentPress?: (index: number) => void
}

export function FlavorPathLabels({ nodes, onSegmentPress }: FlavorPathLabelsProps) {
  const { themed } = useAppTheme()

  return (
    <View style={styles.row}>
      {nodes.map((node, index) => {
        const isLast = index === nodes.length - 1
        const label = (
          <Text
            text={node.label}
            size="xxs"
            weight="medium"
            style={[{ color: node.color }, isLast && themed($activeLabel)]}
            numberOfLines={1}
          />
        )

        return (
          <View key={node.id} style={styles.segment}>
            {onSegmentPress ? (
              <Pressable
                disabled={isLast}
                onPress={() => onSegmentPress(index)}
                style={styles.pressable}
              >
                {label}
              </Pressable>
            ) : (
              label
            )}
            {!isLast && <Text text=" / " size="xxs" style={themed($separator)} />}
          </View>
        )
      })}
    </View>
  )
}

const $activeLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const $separator: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const styles = StyleSheet.create({
  pressable: {
    alignItems: "center",
    flexDirection: "row",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  segment: {
    alignItems: "center",
    flexDirection: "row",
  },
})
