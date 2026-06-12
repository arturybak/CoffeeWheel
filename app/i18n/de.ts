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
    placeholder: "Einstellungen und Präferenzen folgen bald.",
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
