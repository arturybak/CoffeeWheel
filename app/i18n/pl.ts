import { Translations } from "./en"

const pl: Translations = {
  common: {
    cancel: "Anuluj",
    back: "Powrót",
    ok: "OK!",
  },
  welcomeScreen: {
    postscript:
      "psst  — Twoja aplikacja pewnie tak nie wygląda. (Chyba że to projektant dostarczył ci te ekrany – a jeśli tak, to nie zwlekaj i wypuść ją!)",
    readyForLaunch: "Twoja aplikacja jest już prawie gotowa do uruchomienia!",
    exciting: "(Ooo, to ekscytujące!)",
  },
  errorScreen: {
    title: "Coś poszło nie tak!",
    friendlySubtitle:
      "To jest ekran, który użytkownicy zobaczą w środowisku produkcyjnym w przypadku wystąpienia błędu. Warto dostosować ten komunikat (znajdujący się w `app/i18n/en.ts`) i prawdopodobnie również układ (`app/screens/ErrorScreen`). Jeśli chcesz całkowicie usunąć ten element, sprawdź plik `app/app.tsx` pod kątem komponentu <ErrorBoundary>.",
    reset: "ZRESETUJ APLIKACJĘ",
  },
  emptyStateComponent: {
    generic: {
      heading: "Tak pusto... tak smutno",
      content:
        "Nie znaleziono jeszcze żadnych danych. Spróbuj kliknąć przycisk, aby odświeżyć stronę lub ponownie załadować aplikację.",
      button: "Spróbujmy jeszcze raz",
    },
  },
  wheelScreen: {
    title: "Koło kawy",
    subtitle: "Zakręć, aby odkryć nuty smakowe",
    depthBroad: "Szeroki",
    depthNarrowing: "Zawężanie",
    depthSpecific: "Szczegółowe",
    goDeeper: "Dowiedz się więcej",
    saveToSession: "Zapisz w sesji",
    savedToast: "Zapisano {{path}}",
  },
}

export default pl
