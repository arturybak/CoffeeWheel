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

export const haptic = {
  snap: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  drill: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  save: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
}
