import { Translations } from "./en"

const de: Translations = {
  common: {
    cancel: "Abbrechen",
    back: "Zurück",
    ok: "OK!",
  },
  welcomeScreen: {
    postscript:
      "Psst  — So sieht deine App wahrscheinlich nicht aus. (Es sei denn, dein Designer hat dir diese Screenshots gegeben – in diesem Fall: Veröffentliche sie!)",
    readyForLaunch: "Deine App ist fast startbereit!",
    exciting: "(Oh, das ist spannend!)",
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
  wheelScreen: {
    title: "Kaffeerad",
    subtitle: "Drehen, um die Geschmacksnoten zu entdecken",
    depthBroad: "Breit",
    depthNarrowing: "Eingrenzung",
    depthSpecific: "Konkret",
    goDeeper: "Mehr erfahren",
    saveToSession: "In der Sitzung speichern",
    savedToast: "Gespeichert {{path}}",
  },
}

export default de
