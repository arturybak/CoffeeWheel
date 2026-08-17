import { spacing } from "@/theme/spacing"

const TUNING = {
  innerRadiusRatio: 0.14,
  /** Target outer radius as a fraction of screen width. */
  outerRadiusWidthRatio: 0.6,
  /** Cap radius so the wheel can overlap the hero without dominating height. */
  maxHeightRatio: 0.54,
  /** Hero column starts right of this x fraction (clears wheel on the x-axis). */
  heroMinLeftRatio: 0.34,
  /** Room past outerR for the 3-o'clock selection needle. */
  selectionExtent: 18,
  canvasPadding: 12,
  topInset: spacing.xxs,
  /** Pushes wheel center down — overlaps hero vertically while staying clear on x. */
  centerDrop: spacing.xl,
  heroPaddingH: spacing.lg,
  heroPaddingBottom: spacing.lg,
  /** Gap between wheel outer edge and the Cup rail. */
  cupClearGap: spacing.md,
  /** Cap so the Cup column stays a side rail, not a banner. */
  cupMaxWidth: 148,
} as const

/** Stage height guess before onLayout — fraction of window height below top chrome. */
const STAGE_HEIGHT_RATIO = 0.7

export interface WheelLayout {
  wheelOuterR: number
  wheelInnerR: number
  wheelCx: number
  wheelCenterY: number
  wheelCanvasHeight: number
  wheelCanvasWidth: number
  heroMinLeft: number
  heroPaddingH: number
  heroPaddingBottom: number
  /** Narrow top-right rail for Cup notes — clear of the wheel disk. */
  cupColumnWidth: number
  cupPaddingH: number
}

export function estimateStageHeight(screenHeight: number): number {
  return Math.max(screenHeight * STAGE_HEIGHT_RATIO, 1)
}

export function computeWheelLayout(screenWidth: number, stageHeight: number): WheelLayout {
  const height = Math.max(stageHeight, 1)

  const wheelOuterR = Math.min(
    screenWidth * TUNING.outerRadiusWidthRatio,
    height * TUNING.maxHeightRatio,
  )
  const wheelInnerR = wheelOuterR * TUNING.innerRadiusRatio
  const wheelCenterY = wheelOuterR + TUNING.topInset + TUNING.centerDrop
  const wheelCanvasHeight = wheelCenterY + wheelOuterR + TUNING.selectionExtent
  const wheelCanvasWidth = wheelOuterR + TUNING.selectionExtent + TUNING.canvasPadding

  const cupPaddingH = TUNING.heroPaddingH
  // Wheel is left-anchored at cx=0; clear space is everything right of the disk.
  const cupColumnWidth = Math.max(
    96,
    Math.min(TUNING.cupMaxWidth, screenWidth - wheelOuterR - TUNING.cupClearGap - cupPaddingH),
  )

  return {
    wheelOuterR,
    wheelInnerR,
    wheelCx: 0,
    wheelCenterY,
    wheelCanvasHeight,
    wheelCanvasWidth,
    heroMinLeft: screenWidth * TUNING.heroMinLeftRatio,
    heroPaddingH: TUNING.heroPaddingH,
    heroPaddingBottom: TUNING.heroPaddingBottom,
    cupColumnWidth,
    cupPaddingH,
  }
}
