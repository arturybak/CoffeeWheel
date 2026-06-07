import {
  Easing,
  type SharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import { spacing } from "@/theme/spacing"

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

export function snapWheel(rotation: SharedValue<number>, to: number) {
  "worklet"
  rotation.set(withSpring(to, MOTION.wheelSnapSpring))
}

export function springUi(value: SharedValue<number>, to: number) {
  value.set(withSpring(to, MOTION.spring))
}

export function playHeroEnter(opacity: SharedValue<number>, translateY: SharedValue<number>) {
  opacity.set(0)
  translateY.set(spacing.sm)
  opacity.set(withTiming(1, { duration: MOTION.heroEnterMs }))
  translateY.set(withSpring(0, MOTION.spring))
}

export function playSavePulse(scale: SharedValue<number>) {
  scale.set(
    withSequence(withSpring(MOTION.savePulseScale, MOTION.spring), withSpring(1, MOTION.spring)),
  )
}
