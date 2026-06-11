import { useMemo, useState } from "react"
import { StyleSheet } from "react-native"
import {
  Canvas,
  Circle,
  Group,
  Path,
  RadialGradient,
  Skia,
  Text,
  useFont,
  vec,
} from "@shopify/react-native-skia"
import type { Transforms3d } from "@shopify/react-native-skia"
import { GestureDetector } from "react-native-gesture-handler"
import { type SharedValue, useAnimatedReaction, useDerivedValue } from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import type { FlavorNode } from "@/data/flavorWheel"
import { wheelReadableText } from "@/theme/wheelContrast"

import type { WheelGestureReturn } from "../hooks/useWheelGesture"
import { getSegmentLabelColor } from "../utils/getSegmentLabelColor"

const GAP_DEG = 0.25
const LABEL_FONT_SIZE = 14
const NEEDLE_GAP = 8
const NEEDLE_WIDTH = 10
const NEEDLE_HALF_H = 6

function buildNeedlePath(outerR: number, cy: number): ReturnType<typeof Skia.Path.Make> {
  const tipX = outerR + NEEDLE_GAP
  const baseX = tipX + NEEDLE_WIDTH
  const path = Skia.Path.Make()
  path.moveTo(tipX, cy)
  path.lineTo(baseX, cy - NEEDLE_HALF_H)
  path.lineTo(baseX, cy + NEEDLE_HALF_H)
  path.close()
  return path
}

interface FlavorWheelProps {
  items: FlavorNode[]
  outerR: number
  innerR: number
  cx: number
  cy: number
  canvasHeight: number
  pathColors: string[]
  wheelOpacity: SharedValue<number>
  wheelScale: SharedValue<number>
  gestureHook: WheelGestureReturn
}

function buildSegmentPath(
  i: number,
  n: number,
  outerR: number,
  innerR: number,
  cx: number,
  cy: number,
): ReturnType<typeof Skia.Path.Make> {
  const segAngle = (2 * Math.PI) / n
  const gapRad = (GAP_DEG * Math.PI) / 180
  const startA = i * segAngle - segAngle / 2 + gapRad
  const endA = i * segAngle + segAngle / 2 - gapRad

  const startDeg = (startA * 180) / Math.PI
  const sweepDeg = ((endA - startA) * 180) / Math.PI

  const outerRect = { x: cx - outerR, y: cy - outerR, width: outerR * 2, height: outerR * 2 }
  const innerRect = { x: cx - innerR, y: cy - innerR, width: innerR * 2, height: innerR * 2 }

  const path = Skia.Path.Make()
  path.moveTo(cx + outerR * Math.cos(startA), cy + outerR * Math.sin(startA))
  path.arcToOval(outerRect, startDeg, sweepDeg, false)
  path.lineTo(cx + innerR * Math.cos(endA), cy + innerR * Math.sin(endA))
  path.arcToOval(innerRect, startDeg + sweepDeg, -sweepDeg, false)
  path.close()
  return path
}

export function FlavorWheel({
  items,
  outerR,
  innerR,
  cx,
  cy,
  canvasHeight,
  pathColors,
  wheelOpacity,
  wheelScale,
  gestureHook,
}: FlavorWheelProps) {
  const { rotation, activeIndex, gesture } = gestureHook
  const [displayIndex, setDisplayIndex] = useState(0)

  // Live wheel chrome (segment highlight, needle) — scoped to this subtree only.
  useAnimatedReaction(
    () => activeIndex.get(),
    (current, previous) => {
      if (current !== previous) {
        scheduleOnRN(setDisplayIndex, current)
      }
    },
    [activeIndex],
  )

  const labelFont = useFont(
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("@expo-google-fonts/space-grotesk/600SemiBold/SpaceGrotesk_600SemiBold.ttf"),
    LABEL_FONT_SIZE,
  )

  const n = items.length
  const safeDisplayIndex = n > 0 ? Math.min(displayIndex, n - 1) : 0
  const segAngle = n > 0 ? (2 * Math.PI) / n : 0
  const labelR = (outerR + innerR) / 2
  const needlePath = useMemo(() => buildNeedlePath(outerR, cy), [outerR, cy])

  const segmentPaths = useMemo(
    () => items.map((_, i) => buildSegmentPath(i, n, outerR, innerR, cx, cy)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, outerR, innerR, cx, cy],
  )

  const gradientColors = useMemo<string[]>(() => {
    if (pathColors.length === 0) return ["transparent"]
    const stops = pathColors.map((c, i) => {
      const alphaHex = Math.max(8, 44 - i * 10)
        .toString(16)
        .padStart(2, "0")
      return c + alphaHex
    })
    stops.push("transparent")
    return stops
  }, [pathColors])

  const gradientPositions = useMemo<number[]>(() => {
    const len = gradientColors.length
    if (len <= 1) return [1]
    return gradientColors.map((_, i) => i / (len - 1))
  }, [gradientColors])

  const spinTransform = useDerivedValue<Transforms3d>(() => [{ rotate: rotation.get() }])
  const scaleTransform = useDerivedValue<Transforms3d>(() => [{ scale: wheelScale.get() }])

  const canvasWidth = outerR + 30

  return (
    <GestureDetector gesture={gesture}>
      <Canvas style={[styles.canvas, { width: canvasWidth, height: canvasHeight }]}>
        {/* Subtle path-history color wash emanating from the wheel center */}
        {pathColors.length > 0 && (
          <Circle cx={cx} cy={cy} r={outerR * 1.05}>
            <RadialGradient
              c={vec(cx, cy)}
              r={outerR * 1.05}
              colors={gradientColors}
              positions={gradientPositions}
            />
          </Circle>
        )}

        {/* Wheel: scale transition + rotation */}
        <Group transform={scaleTransform} origin={vec(cx, cy)} opacity={wheelOpacity}>
          <Group transform={spinTransform} origin={vec(cx, cy)}>
            {items.map((item, i) => (
              <Path
                key={`seg-${item.id}`}
                path={segmentPaths[i]}
                color={item.color}
                opacity={i === safeDisplayIndex ? 1 : 0.72}
              />
            ))}

            {labelFont &&
              items.map((item, i) => {
                const midAngle = i * segAngle
                const lx = cx + labelR * Math.cos(midAngle)
                const ly = cy + labelR * Math.sin(midAngle)
                const textWidth = labelFont.measureText(item.label).width

                const labelTransform: Transforms3d = [
                  { translateX: lx },
                  { translateY: ly },
                  { rotate: midAngle },
                  { translateX: -textWidth / 2 },
                  { translateY: LABEL_FONT_SIZE / 3 },
                ]

                const labelColor = getSegmentLabelColor(
                  item.color,
                  i === safeDisplayIndex,
                  wheelReadableText,
                )

                return (
                  <Group key={`label-${item.id}`} transform={labelTransform}>
                    <Text x={0} y={0} text={item.label} font={labelFont} color={labelColor} />
                  </Group>
                )
              })}
          </Group>
        </Group>

        {n > 0 && <Path path={needlePath} color={items[safeDisplayIndex].color} />}
      </Canvas>
    </GestureDetector>
  )
}

const styles = StyleSheet.create({
  canvas: {
    left: 0,
    position: "absolute",
    top: 0,
  },
})
