import type { NativeBottomTabIcon } from "@react-navigation/bottom-tabs/unstable"
import type { SFSymbol } from "sf-symbols-typescript"

function sfTabIcon(active: SFSymbol, inactive: SFSymbol) {
  return ({ focused }: { focused: boolean }): NativeBottomTabIcon => ({
    type: "sfSymbol",
    name: focused ? active : inactive,
  })
}

export const mainTabIcons = {
  wheel: sfTabIcon("smallcircle.circle.fill", "smallcircle.circle"),
  journal: sfTabIcon("book.fill", "book"),
  account: sfTabIcon("person.fill", "person"),
} as const
