import { Platform } from "react-native"
import * as Haptics from "expo-haptics"

async function run(fn: () => Promise<void>) {
  if (Platform.OS === "web") return
  try {
    await fn()
  } catch {
    // Haptics unavailable on some simulators — ignore
  }
}

const lightImpact = () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light))

export const haptic = {
  snap: lightImpact,
  back: lightImpact,
  drill: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  save: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
}
