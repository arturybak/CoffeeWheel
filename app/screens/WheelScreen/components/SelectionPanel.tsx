import { useEffect } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated"

import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"

const PANEL_BG = "rgba(255, 252, 249, 0.97)"
const PANEL_BORDER = "rgba(0,0,0,0.06)"
const SHADOW_COLOR = "#000"
const TEXT_WHITE = "#fff"
const LEAF_HINT_COLOR = "#6b5e58"

interface SelectionPanelProps {
  node: FlavorNode | null
  isLeaf: boolean
  isDragging: boolean
  onSelect: () => void
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

export function SelectionPanel({ node, isLeaf, isDragging, onSelect }: SelectionPanelProps) {
  const opacity = useSharedValue(0)
  const translateX = useSharedValue(20)
  const buttonScale = useSharedValue(1)
  const prevNodeId = useSharedValue<string | null>(null)

  useEffect(() => {
    if (!node) return
    if (isDragging) return

    const isNewNode = node.id !== prevNodeId.get()
    prevNodeId.set(node.id)

    if (isNewNode) {
      opacity.set(0)
      translateX.set(16)
      opacity.set(withTiming(1, { duration: 220 }))
      translateX.set(withSpring(0, { damping: 20, stiffness: 260 }))
    } else {
      opacity.set(withTiming(1, { duration: 180 }))
      translateX.set(withSpring(0, { damping: 20, stiffness: 260 }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node?.id, isDragging])

  useEffect(() => {
    if (isDragging) {
      opacity.set(withTiming(0.25, { duration: 120 }))
      translateX.set(withTiming(8, { duration: 120 }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDragging])

  useEffect(() => {
    if (!isDragging && node) {
      buttonScale.set(
        withRepeat(
          withSequence(
            withTiming(1, { duration: 1200 }),
            withTiming(1.04, { duration: 700 }),
            withTiming(1, { duration: 700 }),
          ),
          -1,
          false,
        ),
      )
    } else {
      buttonScale.set(withTiming(1, { duration: 150 }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDragging, node?.id])

  const panelStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ translateX: translateX.get() }],
  }))

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.get() }],
  }))

  if (!node) return null

  const color = node.color
  const label = isLeaf ? "Add to notes" : `Explore`

  return (
    <Animated.View style={[styles.panel, panelStyle]}>
      <View style={[styles.colorBar, { backgroundColor: color }]} />

      <View style={styles.content}>
        <Text style={[styles.nodeName, { color }]} numberOfLines={2}>
          {node.label}
        </Text>

        {isLeaf && (
          <Text style={styles.leafHint} numberOfLines={1}>
            Terminal note
          </Text>
        )}

        <AnimatedPressable
          style={[styles.button, { backgroundColor: color }, buttonStyle]}
          onPress={onSelect}
          onPressIn={() => buttonScale.set(withSpring(0.95, { damping: 20 }))}
          onPressOut={() => buttonScale.set(withSpring(1, { damping: 20 }))}
        >
          <Text style={styles.buttonText}>{label}</Text>
        </AnimatedPressable>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  buttonText: {
    color: TEXT_WHITE,
    fontFamily: "spaceGroteskSemiBold",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  colorBar: {
    width: 5,
  },
  content: {
    flex: 1,
    gap: 10,
    padding: 14,
  },
  leafHint: {
    color: LEAF_HINT_COLOR,
    fontFamily: "spaceGroteskMedium",
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  nodeName: {
    fontFamily: "spaceGroteskBold",
    fontSize: 24,
    letterSpacing: -0.4,
    lineHeight: 28,
  },
  panel: {
    backgroundColor: PANEL_BG,
    borderColor: PANEL_BORDER,
    borderRadius: 16,
    borderWidth: 1,
    elevation: 10,
    flexDirection: "row",
    maxWidth: 174,
    minWidth: 152,
    overflow: "hidden",
    shadowColor: SHADOW_COLOR,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
  },
})
