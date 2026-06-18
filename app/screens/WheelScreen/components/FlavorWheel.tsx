import { useMemo } from "react"
import { StyleSheet } from "react-native"
import { Canvas, Group, Path, Skia, useFont, vec } from "@shopify/react-native-skia"
import type { SkPath } from "@shopify/react-native-skia"
import { GestureDetector } from "react-native-gesture-handler"
import { type SharedValue, useDerivedValue } from "react-native-reanimated"

import type { FlavorNode } from "@/data/flavorWheel"
import { spaceGroteskSemiBoldAsset } from "@/theme/typography"

import { WheelSegment } from "./WheelSegment"
import type { WheelGestureReturn } from "../hooks/useWheelGesture"
import { colorAtSegmentIndex } from "../utils/wheelSegmentMath"

const GAP_DEG = 0.25
const LABEL_FONT_SIZE = 14
const NEEDLE_GAP = 8
const NEEDLE_WIDTH = 10
const NEEDLE_HALF_H = 6

function buildNeedlePath(outerR: number, cy: number): SkPath {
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
  canvasWidth: number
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
): SkPath {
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

interface WheelNeedleProps {
  needlePath: SkPath
  activeIndex: SharedValue<number>
  segmentColors: string[]
}

function WheelNeedle({ needlePath, activeIndex, segmentColors }: WheelNeedleProps) {
  const needleColor = useDerivedValue(() => colorAtSegmentIndex(segmentColors, activeIndex.get()))

  return <Path path={needlePath} color={needleColor} />
}

export function FlavorWheel({
  items,
  outerR,
  innerR,
  cx,
  cy,
  canvasHeight,
  canvasWidth,
  wheelOpacity,
  wheelScale,
  gestureHook,
}: FlavorWheelProps) {
  const { rotation, activeIndex, gesture } = gestureHook

  const labelFont = useFont(spaceGroteskSemiBoldAsset, LABEL_FONT_SIZE)

  const n = items.length
  const segAngle = n > 0 ? (2 * Math.PI) / n : 0
  const labelR = (outerR + innerR) / 2
  const needlePath = useMemo(() => buildNeedlePath(outerR, cy), [outerR, cy])
  const segmentColors = useMemo(() => items.map((item) => item.color), [items])

  const segmentPaths = useMemo(
    () => items.map((_, i) => buildSegmentPath(i, n, outerR, innerR, cx, cy)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, outerR, innerR, cx, cy],
  )

  const spinTransform = useDerivedValue(() => [{ rotate: rotation.get() }])
  const scaleTransform = useDerivedValue(() => [{ scale: wheelScale.get() }])

  return (
    <GestureDetector gesture={gesture}>
      <Canvas style={[styles.canvas, { width: canvasWidth, height: canvasHeight }]}>
        <Group opacity={wheelOpacity}>
          <Group transform={scaleTransform} origin={vec(cx, cy)}>
            <Group transform={spinTransform} origin={vec(cx, cy)}>
              {items.map((item, i) => (
                <WheelSegment
                  key={item.id}
                  item={item}
                  segmentPath={segmentPaths[i]}
                  segmentIndex={i}
                  activeIndex={activeIndex}
                  midAngle={i * segAngle}
                  cx={cx}
                  cy={cy}
                  labelR={labelR}
                  labelFont={labelFont}
                />
              ))}
            </Group>
          </Group>

          {n > 0 && (
            <WheelNeedle
              needlePath={needlePath}
              activeIndex={activeIndex}
              segmentColors={segmentColors}
            />
          )}
        </Group>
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
