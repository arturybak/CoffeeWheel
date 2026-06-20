// TODO: write documentation about fonts and typography along with guides on how to add custom fonts in own
// markdown file and add links from here

import { Platform } from "react-native"
import {
  AtkinsonHyperlegibleNext_300Light as atkinsonLight,
  AtkinsonHyperlegibleNext_400Regular as atkinsonRegular,
  AtkinsonHyperlegibleNext_500Medium as atkinsonMedium,
  AtkinsonHyperlegibleNext_600SemiBold as atkinsonSemiBold,
  AtkinsonHyperlegibleNext_700Bold as atkinsonBold,
} from "@expo-google-fonts/atkinson-hyperlegible-next"

export const customFontsToLoad = {
  atkinsonLight,
  atkinsonRegular,
  atkinsonMedium,
  atkinsonSemiBold,
  atkinsonBold,
}

/** TTF module shared by expo-font and Skia canvas text */
export const atkinsonSemiBoldAsset = atkinsonSemiBold

const fonts = {
  atkinson: {
    // Cross-platform Google font.
    light: "atkinsonLight",
    normal: "atkinsonRegular",
    medium: "atkinsonMedium",
    semiBold: "atkinsonSemiBold",
    bold: "atkinsonBold",
  },
  helveticaNeue: {
    // iOS only font.
    thin: "HelveticaNeue-Thin",
    light: "HelveticaNeue-Light",
    normal: "Helvetica Neue",
    medium: "HelveticaNeue-Medium",
  },
  courier: {
    // iOS only font.
    normal: "Courier",
  },
  sansSerif: {
    // Android only font.
    thin: "sans-serif-thin",
    light: "sans-serif-light",
    normal: "sans-serif",
    medium: "sans-serif-medium",
  },
  monospace: {
    // Android only font.
    normal: "monospace",
  },
}

export const typography = {
  /**
   * The fonts are available to use, but prefer using the semantic name.
   */
  fonts,
  /**
   * The primary font. Used in most places.
   */
  primary: fonts.atkinson,
  /**
   * An alternate font used for perhaps titles and stuff.
   */
  secondary: Platform.select({ ios: fonts.helveticaNeue, android: fonts.sansSerif }),
  /**
   * Lets get fancy with a monospace font!
   */
  code: Platform.select({ ios: fonts.courier, android: fonts.monospace }),
}
