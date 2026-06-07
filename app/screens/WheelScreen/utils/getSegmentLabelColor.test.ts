import { readableColor, transparentize } from "polished"

import { wheelReadableText } from "@/theme/wheelContrast"

import {
  getSegmentLabelColor,
  SEGMENT_LABEL_INACTIVE_FADE,
} from "./getSegmentLabelColor"

describe("getSegmentLabelColor", () => {
  it("uses readable dark text on light segments", () => {
    expect(getSegmentLabelColor("#fbf0d8", true, wheelReadableText)).toBe(
      readableColor("#fbf0d8", wheelReadableText.light, wheelReadableText.dark),
    )
    expect(getSegmentLabelColor("#fde404", false, wheelReadableText)).toBe(
      transparentize(
        SEGMENT_LABEL_INACTIVE_FADE,
        readableColor("#fde404", wheelReadableText.light, wheelReadableText.dark),
      ),
    )
  })

  it("uses readable light text on dark segments", () => {
    expect(getSegmentLabelColor("#301314", true, wheelReadableText)).toBe(
      readableColor("#301314", wheelReadableText.light, wheelReadableText.dark),
    )
    expect(getSegmentLabelColor("#301314", false, wheelReadableText)).toBe(
      transparentize(
        SEGMENT_LABEL_INACTIVE_FADE,
        readableColor("#301314", wheelReadableText.light, wheelReadableText.dark),
      ),
    )
  })
})
