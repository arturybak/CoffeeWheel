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
  tabs: {
    wheel: "Koło",
    journal: "Dziennik",
    account: "Konto",
  },
  journalScreen: {
    placeholder: "Twoje sesje degustacji pojawią się tutaj.",
  },
  accountScreen: {
    appearance: {
      title: "Wygląd",
      theme: "Motyw",
      system: "System",
      light: "Jasny",
      dark: "Ciemny",
    },
    contact: {
      title: "Kontakt",
      feedback: "Wyślij opinię",
    },
    pro: {
      title: "Pro",
      label: "Coffee Wheel Pro",
      comingSoon: "Wkrótce",
    },
    legal: {
      title: "Informacje prawne",
      flavorWheel: "Coffee Taster's Flavor Wheel",
      ccLicense: "Licencja CC BY-NC-ND 4.0",
      privacy: "Polityka prywatności",
      licenses: "Licencje open source",
      comingSoon: "Wkrótce",
    },
    footer: {
      version: "Coffee Wheel v{{version}}",
      attribution: "The Coffee Taster's Flavor Wheel autorstwa SCA i WCR (©2016–2020).",
      license: "Na licencji Creative Commons Attribution-NonCommercial-NoDerivatives 4.0.",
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
    lastSession: "Ostatnia sesja",
  },
}

export default pl
