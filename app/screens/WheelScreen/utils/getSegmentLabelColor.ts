import { readableColor, transparentize } from "polished"

import type { wheelReadableText } from "@/theme/wheelContrast"

/** Opacity removed from inactive segment labels (polished transparentize amount). */
export const SEGMENT_LABEL_INACTIVE_FADE = 0.22

export type ReadableTextPreferences = typeof wheelReadableText

export function getSegmentLabelColor(
  segmentColor: string,
  isActive: boolean,
  preferences: ReadableTextPreferences,
  inactiveFade = SEGMENT_LABEL_INACTIVE_FADE,
): string {
  const base = readableColor(segmentColor, preferences.light, preferences.dark)
  return isActive ? base : transparentize(inactiveFade, base)
}
