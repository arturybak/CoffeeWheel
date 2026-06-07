import { colors as lightColors } from "./colors"

/**
 * Readable text preferences for SCAA wheel segment fills.
 * Uses light-theme neutrals because segment hex values are fixed across app themes.
 */
export const wheelReadableText = {
  light: lightColors.palette.neutral100,
  dark: lightColors.palette.neutral800,
} as const
