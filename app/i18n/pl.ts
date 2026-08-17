import { Translations } from "./en"

const pl: Translations = {
  common: {
    cancel: "Anuluj",
    back: "Powrót",
    ok: "OK!",
  },
  errorScreen: {
    title: "Coś poszło nie tak!",
    friendlySubtitle:
      "To jest ekran, który użytkownicy zobaczą w środowisku produkcyjnym w przypadku wystąpienia błędu. Warto dostosować treść tego komunikatu (znajdującego się w pliku `app/i18n/en.ts`), a prawdopodobnie także układ strony (`app/screens/ErrorScreen`). Jeśli chcesz całkowicie usunąć ten element, sprawdź plik `app/app.tsx` pod kątem komponentu <ErrorBoundary>.",
    reset: "RESETUJ APLIKACJĘ",
  },
  emptyStateComponent: {
    generic: {
      heading: "Tak pusto… tak smutno",
      content:
        "Nie znaleziono jeszcze żadnych danych. Spróbuj kliknąć przycisk, aby odświeżyć stronę lub ponownie załadować aplikację.",
      button: "Spróbujmy jeszcze raz",
    },
  },
  tabs: {
    wheel: "Koło",
    journal: "Czasopismo",
    account: "Konto",
  },
  journalScreen: {
    placeholder: "W tym miejscu będą wyświetlane zapisane degustacje.",
    deleteTasting: "Usuń",
  },
  accountScreen: {
    appearance: {
      title: "Wygląd",
      theme: "Temat",
      light: "Światło",
      dark: "Ciemność",
      system: "System",
    },
    contact: {
      title: "Kontakt",
      feedback: "Wyślij opinię",
    },
    pro: {
      title: "Zalety",
      comingSoon: "Wkrótce",
      label: "Coffee Wheel Pro",
    },
    legal: {
      title: "Informacje prawne",
      flavorWheel: "Koło smaków degustatora kawy",
      ccLicense: "Licencja CC BY-NC-ND 4.0",
      privacy: "Polityka prywatności",
      licenses: "Licencje open source",
      comingSoon: "Wkrótce",
    },
    footer: {
      version: "Koło kawy v{{version}}",
      attribution: "Koło smaków dla degustatorów kawy opracowane przez SCA i WCR (©2016–2020).",
      license:
        "Na licencji Creative Commons Uznanie autorstwa – Użycie niekomercyjne – Bez utworów zależnych 4.0.",
    },
  },
  wheelScreen: {
    title: "Koło kawy",
    subtitle: "Obróć, aby odkryć nuty smakowe",
    depthBroad: "Szeroki",
    depthNarrowing: "Zawężanie",
    depthSpecific: "Szczegółowe",
    goDeeper: "Dowiedz się więcej",
    addNote: "Dodaj nutę",
    commitTasting: "Zapisz degustację",
    save: "Zapisz",
    clear: "Wyczyść",
    discardCup: "Odrzuć filiżankę",
    cupWithCount: "Filiżanka · {{count}}",
    removeNote: "Usuń",
    lastTasting: "Ostatnia degustacja",
    notesCount: "{{count}} nut",
  },
}

export default pl
