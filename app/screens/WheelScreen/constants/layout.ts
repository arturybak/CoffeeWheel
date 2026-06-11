import { Dimensions } from "react-native"

import { spacing } from "@/theme/spacing"

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")

/** Inner hole as a fraction of outer — lower = wider segment slices. */
const WHEEL_INNER_R_RATIO = 0.14

/** Target wheel radius as a fraction of screen width. */
const WHEEL_OUTER_R_RATIO = 0.56

/** Cap radius so the wheel can extend into the hero zone without dominating height. */
const WHEEL_MAX_HEIGHT_RATIO = 0.5

/** Hero stays right of this x so it doesn't collide with the wheel on the x-axis. */
const HERO_MIN_LEFT_RATIO = 0.34

const PATH_BAR_HEIGHT = 72
/** Bottom session strip — label, separator, gradient row (safe area added in screen). */
const SESSION_STRIP_HEIGHT = 76
/** Gap between content top and wheel arc — keeps the top visible without rigid vertical bands. */
const WHEEL_TOP_INSET = spacing.sm
/** Nudge center down so the wheel can overlap the hero vertically while staying clear on x. */
const WHEEL_CENTER_DROP = spacing.lg
/** Room for the 3-o'clock selection needle past outerR. */
const WHEEL_SELECTION_EXTENT = 18
/** Extra canvas width past the needle tip. */
const WHEEL_CANVAS_PADDING = 12

/** Content area below the path bar (safe areas applied separately for hero). */
const CONTENT_HEIGHT = SCREEN_HEIGHT - PATH_BAR_HEIGHT

const wheelOuterR = Math.min(
  SCREEN_WIDTH * WHEEL_OUTER_R_RATIO,
  CONTENT_HEIGHT * WHEEL_MAX_HEIGHT_RATIO,
)

const wheelInnerR = wheelOuterR * WHEEL_INNER_R_RATIO

/** Center Y in content-area coords — top arc at TOP_INSET + CENTER_DROP. */
const wheelCenterY = wheelOuterR + WHEEL_TOP_INSET + WHEEL_CENTER_DROP

/** Full wheel bounding box in content-area coords (for canvas sizing). */
const wheelCanvasTop = 0
const wheelCanvasHeight = wheelCenterY + wheelOuterR + WHEEL_SELECTION_EXTENT

export const SCREEN = { width: SCREEN_WIDTH, height: SCREEN_HEIGHT }

export const WHEEL_CONFIG = {
  wheelOuterR,
  wheelInnerR,
  wheelCx: 0,
  wheelCenterY,
  wheelCanvasTop,
  wheelCanvasHeight,
  wheelCanvasWidth: wheelOuterR + WHEEL_SELECTION_EXTENT + WHEEL_CANVAS_PADDING,
  pathBarHeight: PATH_BAR_HEIGHT,
  sessionStripHeight: SESSION_STRIP_HEIGHT,
  heroPaddingH: spacing.lg,
  heroPaddingBottom: spacing.lg,
  heroMinLeft: SCREEN_WIDTH * HERO_MIN_LEFT_RATIO,
} as const
