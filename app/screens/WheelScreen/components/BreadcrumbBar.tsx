import { useEffect } from "react"
import { Dimensions, Pressable, StyleSheet, View } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated"

import { Text } from "@/components/Text"
import type { FlavorNode } from "@/data/flavorWheel"

const { width: SCREEN_WIDTH } = Dimensions.get("window")

const PADDING_H = 24
const DOT_CENTER_Y = 28
const DOT_RADIUS = 5
const ACTIVE_DOT_RADIUS = 7
const LINE_HEIGHT = 2
const LABEL_MAX_WIDTH = 80

const TITLE_COLOR = "#191015"
const SUBTITLE_COLOR = "#564E4A"
const LABEL_COLOR = "#3C3836"

interface BreadcrumbBarProps {
  path: FlavorNode[]
  onNavigateBack: (index: number) => void
}

interface PathDotProps {
  node: FlavorNode
  index: number
  total: number
  positionX: number
  onPress: () => void
}

function PathDot({ node, index, total, positionX, onPress }: PathDotProps) {
  const scale = useSharedValue(0.4)
  const opacity = useSharedValue(0)

  useEffect(() => {
    scale.set(withSpring(1, { damping: 16, stiffness: 300 }))
    opacity.set(withTiming(1, { duration: 180 }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ scale: scale.get() }],
  }))

  const isLast = index === total - 1
  const r = isLast ? ACTIVE_DOT_RADIUS : DOT_RADIUS
  const isInteractive = index < total - 1

  return (
    <Animated.View
      style={[
        styles.dotWrapper,
        { left: positionX - ACTIVE_DOT_RADIUS, top: DOT_CENTER_Y - ACTIVE_DOT_RADIUS },
        animStyle,
      ]}
    >
      <Pressable
        onPress={isInteractive ? onPress : undefined}
        style={[
          styles.dotHitArea,
          { backgroundColor: node.color, width: r * 2, height: r * 2, borderRadius: r },
          isLast && styles.activeDot,
          !isInteractive && styles.nonInteractive,
        ]}
      />
      <Text
        style={[
          styles.dotLabel,
          {
            color: LABEL_COLOR,
            left: -LABEL_MAX_WIDTH / 2 + r,
            top: r * 2 + 5,
          },
        ]}
        numberOfLines={1}
      >
        {node.label}
      </Text>
    </Animated.View>
  )
}

export function BreadcrumbBar({ path, onNavigateBack }: BreadcrumbBarProps) {
  if (path.length === 0) {
    return (
      <View style={styles.emptyBar}>
        <Text style={styles.title}>Coffee Wheel</Text>
        <Text style={styles.subtitle}>Spin to explore flavour notes</Text>
      </View>
    )
  }

  const available = SCREEN_WIDTH - PADDING_H * 2
  const stepWidth = path.length > 1 ? available / (path.length - 1) : 0
  const dotXPositions = path.map((_, i) => PADDING_H + i * stepWidth)

  const lineLeft = dotXPositions[0]
  const lineRight = dotXPositions[path.length - 1]
  const lineWidth = lineRight - lineLeft

  const rawColors = path.map((n) => n.color)
  while (rawColors.length < 2) rawColors.push(rawColors[0] ?? "#ccc")
  const lineColors = rawColors as [string, string, ...string[]]

  return (
    <View style={styles.container}>
      {path.length > 1 && (
        <LinearGradient
          colors={lineColors}
          end={{ x: 1, y: 0.5 }}
          start={{ x: 0, y: 0.5 }}
          style={[
            styles.gradientLine,
            {
              left: lineLeft,
              top: DOT_CENTER_Y - LINE_HEIGHT / 2,
              width: lineWidth,
            },
          ]}
        />
      )}

      {path.map((node, i) => (
        <PathDot
          key={node.id}
          index={i}
          node={node}
          positionX={dotXPositions[i]}
          total={path.length}
          onPress={() => onNavigateBack(i)}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  activeDot: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  container: {
    height: 64,
  },
  dotHitArea: {
    alignSelf: "flex-start",
  },
  dotLabel: {
    fontFamily: "spaceGroteskMedium",
    fontSize: 10,
    letterSpacing: 0.2,
    position: "absolute",
    textAlign: "center",
    width: LABEL_MAX_WIDTH,
  },
  dotWrapper: {
    alignItems: "center",
    position: "absolute",
  },
  emptyBar: {
    height: 64,
    justifyContent: "center",
    paddingHorizontal: PADDING_H,
  },
  gradientLine: {
    height: LINE_HEIGHT,
    position: "absolute",
  },
  nonInteractive: {
    opacity: 1,
  },
  subtitle: {
    color: SUBTITLE_COLOR,
    fontFamily: "spaceGroteskRegular",
    fontSize: 12,
    marginTop: 3,
  },
  title: {
    color: TITLE_COLOR,
    fontFamily: "spaceGroteskBold",
    fontSize: 17,
    letterSpacing: 0.3,
  },
})
