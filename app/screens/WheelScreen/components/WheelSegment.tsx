import { memo, useMemo } from "react"
import { Group, Path, Text } from "@shopify/react-native-skia"
import type { SkFont, SkPath, Transforms3d } from "@shopify/react-native-skia"

import type { FlavorNode } from "@/data/flavorWheel"
import { wheelReadableText } from "@/theme/wheelContrast"

import { getSegmentLabelColor } from "../utils/getSegmentLabelColor"

const LABEL_FONT_SIZE = 14

interface WheelSegmentProps {
  item: FlavorNode
  segmentPath: SkPath
  isActive: boolean
  midAngle: number
  cx: number
  cy: number
  labelR: number
  labelFont: SkFont | null
}

export const WheelSegment = memo(function WheelSegment({
  item,
  segmentPath,
  isActive,
  midAngle,
  cx,
  cy,
  labelR,
  labelFont,
}: WheelSegmentProps) {
  const labelTransform = useMemo((): Transforms3d | null => {
    if (!labelFont) return null

    const lx = cx + labelR * Math.cos(midAngle)
    const ly = cy + labelR * Math.sin(midAngle)
    const textWidth = labelFont.measureText(item.label).width

    return [
      { translateX: lx },
      { translateY: ly },
      { rotate: midAngle },
      { translateX: -textWidth / 2 },
      { translateY: LABEL_FONT_SIZE / 3 },
    ]
  }, [cx, cy, labelR, midAngle, labelFont, item.label])

  const labelColor = useMemo(
    () => getSegmentLabelColor(item.color, isActive, wheelReadableText),
    [item.color, isActive],
  )

  return (
    <Group>
      <Path path={segmentPath} color={item.color} opacity={isActive ? 1 : 0.72} />
      {labelFont && labelTransform && (
        <Group transform={labelTransform}>
          <Text x={0} y={0} text={item.label} font={labelFont} color={labelColor} />
        </Group>
      )}
    </Group>
  )
})
