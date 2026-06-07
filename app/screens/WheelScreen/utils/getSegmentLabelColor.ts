import { getLuminance, transparentize } from "polished"

import type { wheelReadableText } from "@/theme/wheelContrast"

/** Opacity removed from inactive segment labels (polished transparentize amount). */
export const SEGMENT_LABEL_INACTIVE_FADE = 0.22

/**
 * Luminance above which segment labels use dark ink; below uses white.
 * Polished readableColor defaults to 0.179 — too low for saturated SCAA wheel colors.
 * Raise to keep white text on more mid-dark segments; lower to prefer dark text earlier.
 */
export const SEGMENT_LABEL_LUMINANCE_THRESHOLD = 0.42

export type ReadableTextPreferences = typeof wheelReadableText

export function getSegmentLabelColor(
  segmentColor: string,
  isActive: boolean,
  preferences: ReadableTextPreferences,
  inactiveFade = SEGMENT_LABEL_INACTIVE_FADE,
  luminanceThreshold = SEGMENT_LABEL_LUMINANCE_THRESHOLD,
): string {
  const shouldUseDarkText = getLuminance(segmentColor) > luminanceThreshold
  const base = shouldUseDarkText ? preferences.dark : preferences.light
  return isActive ? base : transparentize(inactiveFade, base)
}
