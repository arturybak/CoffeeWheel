import { useState } from "react"
import { type SharedValue, useAnimatedReaction } from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

/** Mirrors settled segment index for React props — updates on snap, not during drag. */
export function useSettledSegmentIndex(settledIndex: SharedValue<number>) {
  const [index, setIndex] = useState(0)

  useAnimatedReaction(
    () => settledIndex.get(),
    (current, previous) => {
      if (previous === null || current !== previous) {
        scheduleOnRN(setIndex, current)
      }
    },
  )

  return index
}
