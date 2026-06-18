import {
  Easing,
  type SharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import { spacing } from "@/theme/spacing"

import { activeIndexFromRotation } from "./wheelSegmentMath"
import { MOTION } from "../constants/motion"

const ease = Easing.out(Easing.cubic)
const wheelOut = { duration: MOTION.wheelOutMs, easing: ease }
const wheelIn = { duration: MOTION.wheelInMs, easing: ease }

export function runWheelExit(
  opacity: SharedValue<number>,
  scale: SharedValue<number>,
  exitScale: number,
  onComplete: () => void,
) {
  opacity.set(withTiming(0, { duration: MOTION.wheelOutMs }, () => scheduleOnRN(onComplete)))
  scale.set(withTiming(exitScale, wheelOut))
}

export function runWheelEnter(
  opacity: SharedValue<number>,
  scale: SharedValue<number>,
  enterScale: number,
) {
  scale.set(enterScale)
  opacity.set(withTiming(1, wheelIn))
  scale.set(withTiming(1, wheelIn))
}

function snapWheel(rotation: SharedValue<number>, to: number, hapticsOn?: SharedValue<boolean>) {
  "worklet"
  rotation.set(
    withSpring(to, MOTION.wheelSnapSpring, (finished) => {
      if (!finished) return
      hapticsOn?.set(false)
    }),
  )
}

/** Snap to `to` and commit settled segment index immediately; spring only animates rotation. */
export function snapWheelAndCommitSelection(
  rotation: SharedValue<number>,
  to: number,
  segCount: SharedValue<number>,
  settledIndex: SharedValue<number>,
  hapticsOn: SharedValue<boolean>,
) {
  "worklet"
  settledIndex.set(activeIndexFromRotation(to, segCount.get()))
  snapWheel(rotation, to, hapticsOn)
}

/** Snap back to origin; settled index resets immediately, not when spring finishes. */
export function snapWheelToOrigin(
  rotation: SharedValue<number>,
  settledIndex: SharedValue<number>,
) {
  "worklet"
  settledIndex.set(0)
  snapWheel(rotation, 0)
}

export function springUi(value: SharedValue<number>, to: number) {
  value.set(withSpring(to, MOTION.spring))
}

export function playHeroMotion(translateY: SharedValue<number>) {
  translateY.set(spacing.xxxs)
  translateY.set(withSpring(0, MOTION.heroSpring))
}

export function playSavePulse(scale: SharedValue<number>) {
  scale.set(
    withSequence(withSpring(MOTION.savePulseScale, MOTION.spring), withSpring(1, MOTION.spring)),
  )
}
