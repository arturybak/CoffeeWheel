import { useCallback } from "react"
import { StyleSheet } from "react-native"

import { TabScreenLayout } from "@/components/TabScreenLayout"
import { links } from "@/config/links"
import { spacing } from "@/theme/spacing"
import { openLinkInBrowser } from "@/utils/openLinkInBrowser"

import { AccountFooter } from "./components/AccountFooter"
import { SettingsRow } from "./components/SettingsRow"
import { SettingsSection } from "./components/SettingsSection"
import { ThemePicker } from "./components/ThemePicker"

export function AccountScreen() {
  const openFeedback = useCallback(() => openLinkInBrowser(links.feedback), [])
  const openFlavorWheel = useCallback(() => openLinkInBrowser(links.flavorWheel), [])
  const openCcLicense = useCallback(() => openLinkInBrowser(links.ccByNcNd40), [])

  return (
    <TabScreenLayout scroll contentContainerStyle={styles.content}>
      <SettingsSection titleTx="accountScreen:appearance.title">
        <ThemePicker />
      </SettingsSection>

      <SettingsSection titleTx="accountScreen:contact.title">
        <SettingsRow
          labelTx="accountScreen:contact.feedback"
          showChevron
          isLast
          onPress={openFeedback}
        />
      </SettingsSection>

      <SettingsSection titleTx="accountScreen:pro.title">
        <SettingsRow
          labelTx="accountScreen:pro.label"
          detailTx="accountScreen:pro.comingSoon"
          disabled
          isLast
        />
      </SettingsSection>

      <SettingsSection titleTx="accountScreen:legal.title">
        <SettingsRow
          labelTx="accountScreen:legal.flavorWheel"
          showChevron
          onPress={openFlavorWheel}
        />
        <SettingsRow labelTx="accountScreen:legal.ccLicense" showChevron onPress={openCcLicense} />
        <SettingsRow
          labelTx="accountScreen:legal.privacy"
          detailTx="accountScreen:legal.comingSoon"
          disabled
        />
        <SettingsRow
          labelTx="accountScreen:legal.licenses"
          detailTx="accountScreen:legal.comingSoon"
          disabled
          isLast
        />
      </SettingsSection>

      <AccountFooter />
    </TabScreenLayout>
  )
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
})
