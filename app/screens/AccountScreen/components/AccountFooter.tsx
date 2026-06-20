import { useCallback } from "react"
import { Pressable, StyleSheet, TextStyle, View } from "react-native"
import Constants from "expo-constants"

import { Text } from "@/components/Text"
import { links } from "@/config/links"
import type { TxKeyPath } from "@/i18n"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"
import type { ThemedStyle } from "@/theme/types"
import { openLinkInBrowser } from "@/utils/openLinkInBrowser"

const appVersion = Constants.expoConfig?.version ?? "1.0.0"

export function AccountFooter() {
  const { themed } = useAppTheme()
  const openFlavorWheel = useCallback(() => openLinkInBrowser(links.flavorWheel), [])
  const openCcLicense = useCallback(() => openLinkInBrowser(links.ccByNcNd40), [])

  return (
    <View style={styles.footer}>
      <Text
        tx="accountScreen:footer.version"
        txOptions={{ version: appVersion }}
        size="xxs"
        style={themed($footerLine)}
      />
      <FooterLink tx="accountScreen:footer.attribution" onPress={openFlavorWheel} />
      <FooterLink tx="accountScreen:footer.license" onPress={openCcLicense} />
    </View>
  )
}

function FooterLink({ tx, onPress }: { tx: TxKeyPath; onPress: () => void }) {
  const { themed } = useAppTheme()

  return (
    <Pressable accessibilityRole="link" onPress={onPress}>
      <Text tx={tx} size="xxs" style={themed($footerLink)} />
    </Pressable>
  )
}

const $footerLine: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  lineHeight: 20,
  textAlign: "center",
})

const $footerLink: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.tint,
  lineHeight: 20,
  textAlign: "center",
  textDecorationLine: "underline",
})

const styles = StyleSheet.create({
  footer: {
    gap: spacing.xxs,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
})
