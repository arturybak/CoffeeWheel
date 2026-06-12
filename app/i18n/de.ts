import { Translations } from "./en"

const de: Translations = {
  common: {
    cancel: "Abbrechen",
    back: "Zurück",
    ok: "OK!",
  },
  errorScreen: {
    title: "Es ist ein Fehler aufgetreten!",
    friendlySubtitle:
      "Dies ist der Bildschirm, den Ihre Benutzer in der Produktionsumgebung sehen, wenn ein Fehler auftritt. Sie sollten diese Meldung (zu finden in `app/i18n/en.ts`) und wahrscheinlich auch das Layout (in `app/screens/ErrorScreen`) anpassen. Wenn Sie dies vollständig entfernen möchten, suchen Sie in `app/app.tsx` nach der Komponente <ErrorBoundary>.",
    reset: "APP ZURÜCKSETZEN",
  },
  emptyStateComponent: {
    generic: {
      heading: "So leer... so traurig",
      content:
        "Es wurden noch keine Daten gefunden. Klicken Sie auf die Schaltfläche, um die Seite zu aktualisieren oder die App neu zu laden.",
      button: "Versuchen wir es noch einmal",
    },
  },
  tabs: {
    wheel: "Rad",
    journal: "Journal",
    account: "Konto",
  },
  journalScreen: {
    placeholder: "Deine Verkostungssitzungen erscheinen hier.",
  },
  accountScreen: {
    appearance: {
      title: "Darstellung",
      theme: "Design",
      system: "System",
      light: "Hell",
      dark: "Dunkel",
    },
    contact: {
      title: "Kontakt",
      feedback: "Feedback senden",
    },
    pro: {
      title: "Pro",
      label: "Coffee Wheel Pro",
      comingSoon: "Demnächst",
    },
    legal: {
      title: "Rechtliches",
      flavorWheel: "Coffee Taster's Flavor Wheel",
      ccLicense: "CC BY-NC-ND 4.0 Lizenz",
      privacy: "Datenschutz",
      licenses: "Open-Source-Lizenzen",
      comingSoon: "Demnächst",
    },
    footer: {
      version: "Coffee Wheel v{{version}}",
      attribution: "The Coffee Taster's Flavor Wheel von SCA und WCR (©2016–2020).",
      license: "Lizenziert unter Creative Commons Attribution-NonCommercial-NoDerivatives 4.0.",
    },
  },
  wheelScreen: {
    title: "Kaffeerad",
    subtitle: "Drehen, um die Geschmacksnoten zu entdecken",
    depthBroad: "Breit",
    depthNarrowing: "Eingrenzung",
    depthSpecific: "Konkret",
    goDeeper: "Mehr erfahren",
    saveToSession: "In der Sitzung speichern",
    lastSession: "Letzte Sitzung",
  },
}

export default de
