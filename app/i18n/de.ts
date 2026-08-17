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
      "Dies ist die Seite, die Ihre Benutzer in der Produktionsumgebung sehen, wenn ein Fehler auftritt. Sie sollten diese Meldung (zu finden in `app/i18n/en.ts`) und wahrscheinlich auch das Layout (`app/screens/ErrorScreen`) anpassen. Wenn Sie diese Anzeige vollständig entfernen möchten, suchen Sie in `app/app.tsx` nach der Komponente <ErrorBoundary>.",
    reset: "APP ZURÜCKSETZEN",
  },
  emptyStateComponent: {
    generic: {
      heading: "So leer … so traurig",
      content:
        "Es wurden noch keine Daten gefunden. Klicken Sie auf die Schaltfläche, um die App zu aktualisieren oder neu zu laden.",
      button: "Versuchen wir es noch einmal",
    },
  },
  tabs: {
    wheel: "Rad",
    journal: "Zeitschrift",
    account: "Konto",
  },
  journalScreen: {
    placeholder: "Hier werden die gespeicherten Verkostungen angezeigt.",
    deleteTasting: "Löschen",
  },
  accountScreen: {
    appearance: {
      title: "Aussehen",
      theme: "Thema",
      light: "Licht",
      dark: "Dunkel",
      system: "System",
    },
    contact: {
      title: "Kontakt",
      feedback: "Feedback senden",
    },
    pro: {
      comingSoon: "Demnächst",
      title: "Pro",
      label: "Coffee Wheel Pro",
    },
    legal: {
      title: "Rechtliches",
      flavorWheel: "Das Aromarad für Kaffeeverkoster",
      ccLicense: "CC BY-NC-ND 4.0-Lizenz",
      privacy: "Datenschutzerklärung",
      licenses: "Open-Source-Lizenzen",
      comingSoon: "Demnächst",
    },
    footer: {
      attribution: "Das Aromarad für Kaffeeverkoster der SCA und WCR (©2016–2020).",
      license:
        "Lizenziert unter Creative Commons Namensnennung – Nicht kommerziell – Keine Bearbeitungen 4.0.",
      version: "Coffee Wheel v{{version}}",
    },
  },
  wheelScreen: {
    title: "Kaffeerad",
    subtitle: "Drehen, um die Geschmacksnoten zu entdecken",
    depthBroad: "Breit",
    depthNarrowing: "Eingrenzung",
    depthSpecific: "Spezifisch",
    goDeeper: "Mehr erfahren",
    addNote: "Note hinzufügen",
    commitTasting: "Verkostung speichern",
    save: "Speichern",
    clear: "Leeren",
    discardCup: "Tasse verwerfen",
    cupWithCount: "Tasse · {{count}}",
    removeNote: "Entfernen",
    lastTasting: "Letzte Verkostung",
    notesCount: "{{count}} Noten",
  },
}

export default de
