import { useLayoutEffect, useMemo, useRef } from "react"
import {
  Easing,
  FadeInRight,
  FadeOutRight,
  useSharedValue,
  type EntryAnimationsValues,
  type ExitAnimationsValues,
  type LayoutAnimation,
  type SharedValue,
} from "react-native-reanimated"

import { MOTION } from "../constants/motion"

export type PathAnimDirection = "in" | "out" | "none"

const enterEase = Easing.out(Easing.cubic)
const exitEase = Easing.in(Easing.cubic)

const builtEnter = FadeInRight.duration(MOTION.breadcrumbEnterMs)
  .easing(enterEase)
  .withInitialValues({ translateX: MOTION.breadcrumbSlideX })
  .build() as (values: EntryAnimationsValues) => LayoutAnimation

const builtExit = FadeOutRight.duration(MOTION.breadcrumbExitMs).easing(exitEase).build() as (
  values: ExitAnimationsValues,
) => LayoutAnimation

/** Reads direction at animation time — static entering/exiting props miss unmounting node. */
export function breadcrumbEnterWhen(direction: SharedValue<PathAnimDirection>) {
  return (values: EntryAnimationsValues) => {
    "worklet"
    if (direction.get() !== "in") return { initialValues: values, animations: {} }
    return builtEnter(values)
  }
}

export function breadcrumbExitWhen(direction: SharedValue<PathAnimDirection>) {
  return (values: ExitAnimationsValues) => {
    "worklet"
    if (direction.get() !== "out") return { initialValues: values, animations: {} }
    return builtExit(values)
  }
}

/**
 * Direction-gated breadcrumb enter/exit. Exit worklet runs during commit unmount,
 * so animDirection must be set before paint
 */
export function usePathBreadcrumbMotion(pathLength: number) {
  const animDirection = useSharedValue<PathAnimDirection>("none")
  const prevLengthRef = useRef(pathLength)

  const prev = prevLengthRef.current
  if (pathLength > prev) animDirection.set("in")
  else if (pathLength < prev) animDirection.set("out")
  else animDirection.set("none")

  useLayoutEffect(() => {
    prevLengthRef.current = pathLength
  }, [pathLength])

  const segmentEnter = useMemo(() => breadcrumbEnterWhen(animDirection), [animDirection])
  const segmentExit = useMemo(() => breadcrumbExitWhen(animDirection), [animDirection])

  return { segmentEnter, segmentExit }
}
