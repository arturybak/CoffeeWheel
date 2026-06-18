import { Pressable, StyleSheet, TextStyle, View } from "react-native"
import Animated from "react-native-reanimated"

import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { usePathBreadcrumbMotion } from "../hooks/usePathBreadcrumbMotion"

interface FlavorPathLabelsProps {
  nodes: FlavorNode[]
  onSegmentPress: (index: number) => void
}

export function FlavorPathLabels({ nodes, onSegmentPress }: FlavorPathLabelsProps) {
  const { themed } = useAppTheme()
  const { segmentEnter, segmentExit } = usePathBreadcrumbMotion(nodes.length)

  const prefix = nodes.slice(0, -1)
  const last = nodes.at(-1)
  if (!last) return null

  return (
    <View style={styles.row}>
      {prefix.map((node, index) => (
        <View key={node.id} style={styles.segment}>
          <Pressable onPress={() => onSegmentPress(index)} style={styles.pressable}>
            <Text
              text={node.label}
              size="xxs"
              weight="medium"
              style={{ color: node.color }}
              numberOfLines={1}
            />
          </Pressable>
          <Text text=" / " size="xxs" style={themed($separator)} />
        </View>
      ))}
      <Animated.View
        key={last.id}
        entering={segmentEnter}
        exiting={segmentExit}
        style={styles.segment}
      >
        <Pressable disabled style={styles.pressable}>
          <Text
            text={last.label}
            size="xxs"
            weight="medium"
            style={[{ color: last.color }, themed($activeLabel)]}
            numberOfLines={1}
          />
        </Pressable>
      </Animated.View>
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
