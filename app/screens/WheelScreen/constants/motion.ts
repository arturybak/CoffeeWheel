export const MOTION = {
  spring: { damping: 20, stiffness: 200 },
  heroSpring: { damping: 36, stiffness: 110, mass: 1 },
  breadcrumbEnterMs: 260,
  breadcrumbExitMs: 190,
  breadcrumbSlideX: 10,
  savePulseScale: 1.07,
  wheelOutMs: 100,
  wheelInMs: 180,
  wheelSnapSpring: { damping: 32, stiffness: 150, mass: 0.9 },
} as const

export const WHEEL_LEVEL_SCALE = {
  drill: { exit: 1.06, enter: 0.94 },
  back: { exit: 0.94, enter: 1.04 },
} as const
