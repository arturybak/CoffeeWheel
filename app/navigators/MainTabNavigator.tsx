import type { ComponentType } from "react"
import { createNativeBottomTabNavigator } from "@react-navigation/bottom-tabs/unstable"

import { translate } from "@/i18n/translate"
import { AccountScreen } from "@/screens/AccountScreen/AccountScreen"
import { JournalScreen } from "@/screens/JournalScreen/JournalScreen"
import { WheelScreen } from "@/screens/WheelScreen/WheelScreen"
import { useAppTheme } from "@/theme/context"

import { mainTabIcons } from "./mainTabIcons"
import type { MainTabParamList } from "./navigationTypes"

const Tab = createNativeBottomTabNavigator<MainTabParamList>()

type NativeTabIcon = (typeof mainTabIcons)[keyof typeof mainTabIcons]

const TABS: {
  name: keyof MainTabParamList
  component: ComponentType
  labelKey: "tabs:wheel" | "tabs:journal" | "tabs:account"
  icon: NativeTabIcon
}[] = [
  {
    name: "Wheel",
    component: WheelScreen,
    labelKey: "tabs:wheel",
    icon: mainTabIcons.wheel,
  },
  {
    name: "Journal",
    component: JournalScreen,
    labelKey: "tabs:journal",
    icon: mainTabIcons.journal,
  },
  {
    name: "Account",
    component: AccountScreen,
    labelKey: "tabs:account",
    icon: mainTabIcons.account,
  },
]

export function MainTabNavigator() {
  const {
    theme: { colors },
  } = useAppTheme()

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabBarActive,
        tabBarInactiveTintColor: colors.tabBarInactive,
      }}
    >
      {TABS.map(({ name, component, labelKey, icon }) => (
        <Tab.Screen
          key={name}
          name={name}
          component={component}
          options={{
            tabBarLabel: translate(labelKey),
            tabBarIcon: icon,
          }}
        />
      ))}
    </Tab.Navigator>
  )
}
