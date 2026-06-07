import { transparentize } from "polished"

import { wheelReadableText } from "@/theme/wheelContrast"

import { getSegmentLabelColor, SEGMENT_LABEL_INACTIVE_FADE } from "./getSegmentLabelColor"

describe("getSegmentLabelColor", () => {
  it("uses dark text on light segments", () => {
    expect(getSegmentLabelColor("#fbf0d8", true, wheelReadableText)).toBe(wheelReadableText.dark)
    expect(getSegmentLabelColor("#fde404", false, wheelReadableText)).toBe(
      transparentize(SEGMENT_LABEL_INACTIVE_FADE, wheelReadableText.dark),
    )
  })

  it("uses light text on dark segments", () => {
    expect(getSegmentLabelColor("#301314", true, wheelReadableText)).toBe(wheelReadableText.light)
    expect(getSegmentLabelColor("#301314", false, wheelReadableText)).toBe(
      transparentize(SEGMENT_LABEL_INACTIVE_FADE, wheelReadableText.light),
    )
  })

  it("keeps light text on saturated mid-dark segments above polished default", () => {
    // Luminance ~0.21 — polished readableColor picks dark text; our threshold does not.
    expect(getSegmentLabelColor("#e04b30", true, wheelReadableText)).toBe(wheelReadableText.light)
  })

  it("respects a custom luminance threshold", () => {
    expect(
      getSegmentLabelColor("#e04b30", true, wheelReadableText, SEGMENT_LABEL_INACTIVE_FADE, 0.15),
    ).toBe(wheelReadableText.dark)
  })
})
