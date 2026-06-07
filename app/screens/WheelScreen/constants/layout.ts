import { Dimensions } from "react-native"

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")

/** Visible width of the docked wheel column (left side). */
const WHEEL_COLUMN_WIDTH_RATIO = 0.35

/** Outer radius relative to column width — controls how far the arc peeks in. */
const WHEEL_OUTER_R_RATIO = 1.45

/** Inner hole as a fraction of outer — lower = wider segment slices (more room for labels). */
const WHEEL_INNER_R_RATIO = 0.14

const wheelColumnWidth = SCREEN_WIDTH * WHEEL_COLUMN_WIDTH_RATIO
const wheelOuterR = wheelColumnWidth * WHEEL_OUTER_R_RATIO
const wheelInnerR = wheelOuterR * WHEEL_INNER_R_RATIO

export const SCREEN = { width: SCREEN_WIDTH, height: SCREEN_HEIGHT }

export const WHEEL_CONFIG = {
  wheelColumnWidth,
  wheelOuterR,
  wheelInnerR,
  wheelCx: 0,
  pathBarHeight: 72,
  heroPaddingH: 20,
  heroPaddingTop: 12,
  edgeFadeWidth: 28,
} as const
