const en = {
  common: {
    ok: "OK!",
    cancel: "Cancel",
    back: "Back",
  },
  errorScreen: {
    title: "Something went wrong!",
    friendlySubtitle:
      "This is the screen that your users will see in production when an error is thrown. You'll want to customize this message (located in `app/i18n/en.ts`) and probably the layout as well (`app/screens/ErrorScreen`). If you want to remove this entirely, check `app/app.tsx` for the <ErrorBoundary> component.",
    reset: "RESET APP",
  },
  emptyStateComponent: {
    generic: {
      heading: "So empty... so sad",
      content: "No data found yet. Try clicking the button to refresh or reload the app.",
      button: "Let's try this again",
    },
  },
  tabs: {
    wheel: "Wheel",
    journal: "Journal",
    account: "Account",
  },
  journalScreen: {
    placeholder: "Saved tastings will show up here.",
    deleteTasting: "Delete",
  },
  accountScreen: {
    appearance: {
      title: "Appearance",
      theme: "Theme",
      system: "System",
      light: "Light",
      dark: "Dark",
    },
    contact: {
      title: "Contact",
      feedback: "Send feedback",
    },
    pro: {
      title: "Pro",
      label: "Coffee Wheel Pro",
      comingSoon: "Coming soon",
    },
    legal: {
      title: "Legal",
      flavorWheel: "Coffee Taster's Flavor Wheel",
      ccLicense: "CC BY-NC-ND 4.0 License",
      privacy: "Privacy policy",
      licenses: "Open-source licenses",
      comingSoon: "Coming soon",
    },
    footer: {
      version: "Coffee Wheel v{{version}}",
      attribution: "The Coffee Taster's Flavor Wheel by the SCA and WCR (©2016–2020).",
      license: "Licensed under Creative Commons Attribution-NonCommercial-NoDerivatives 4.0.",
    },
  },
  wheelScreen: {
    title: "Coffee Wheel",
    subtitle: "Spin to explore flavour notes",
    depthBroad: "Broad",
    depthNarrowing: "Narrowing",
    depthSpecific: "Specific",
    goDeeper: "Go deeper",
    addNote: "Add note",
    commitTasting: "Save tasting",
    save: "Save",
    clear: "Clear",
    discardCup: "Discard cup",
    cupWithCount: "Cup · {{count}}",
    removeNote: "Remove",
    lastTasting: "Last tasting",
    notesCount: "{{count}} notes",
  },
}

export default en
export type Translations = typeof en
