import { ComponentProps } from "react"
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs"
import { NavigationContainer } from "@react-navigation/native"

export type MainTabParamList = {
  Wheel: undefined
  Journal: undefined
  Account: undefined
}

/** Root navigator param list — bottom tabs at the app root. */
export type AppStackParamList = MainTabParamList

export type MainTabScreenProps<T extends keyof MainTabParamList> = BottomTabScreenProps<
  MainTabParamList,
  T
>

export interface NavigationProps extends Partial<
  ComponentProps<typeof NavigationContainer<AppStackParamList>>
> {}
