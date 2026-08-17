import { Translations } from "./en"

const fr: Translations = {
  common: {
    ok: "OK !",
    cancel: "Annuler",
    back: "Retour",
  },
  errorScreen: {
    title: "Une erreur s'est produite !",
    friendlySubtitle:
      "Voici l'écran que vos utilisateurs verront en production lorsqu'une erreur se produira. Vous souhaiterez sans doute personnaliser ce message (situé dans `app/i18n/en.ts`) ainsi que la mise en page (`app/screens/ErrorScreen`). Si vous souhaitez supprimer complètement cet écran, recherchez le composant <ErrorBoundary> dans `app/app.tsx`.",
    reset: "RÉINITIALISER L'APPLICATION",
  },
  emptyStateComponent: {
    generic: {
      heading: "Tellement vide… tellement triste",
      content:
        "Aucune donnée n'a encore été trouvée. Essayez de cliquer sur le bouton pour actualiser ou recharger l'application.",
      button: "On recommence ?",
    },
  },
  tabs: {
    wheel: "Roue",
    account: "Compte",
    journal: "Journal",
  },
  journalScreen: {
    placeholder: "Les dégustations enregistrées s'afficheront ici.",
    deleteTasting: "Supprimer",
  },
  accountScreen: {
    appearance: {
      title: "Aspect",
      theme: "Thème",
      system: "Système",
      light: "Lumière",
      dark: "Sombre",
    },
    contact: {
      feedback: "Envoyer vos commentaires",
      title: "Contact",
    },
    pro: {
      comingSoon: "À venir",
      title: "Pro",
      label: "Coffee Wheel Pro",
    },
    legal: {
      title: "Mentions légales",
      flavorWheel: "La roue des arômes du dégustateur de café",
      ccLicense: "Licence CC BY-NC-ND 4.0",
      privacy: "Politique de confidentialité",
      licenses: "Licences open source",
      comingSoon: "À venir",
    },
    footer: {
      attribution:
        "La roue des arômes du dégustateur de café, élaborée par la SCA et la WCR (©2016–2020).",
      license:
        "Sous licence Creative Commons Attribution - Pas d'utilisation commerciale - Pas de modification 4.0.",
      version: "Coffee Wheel v{{version}}",
    },
  },
  wheelScreen: {
    title: "Roue du café",
    subtitle: "Faites tourner pour découvrir les notes aromatiques",
    depthBroad: "Large",
    depthNarrowing: "Restriction",
    depthSpecific: "Spécifique",
    goDeeper: "Approfondir le sujet",
    addNote: "Ajouter une note",
    commitTasting: "Enregistrer la dégustation",
    save: "Enregistrer",
    clear: "Vider",
    discardCup: "Abandonner la tasse",
    cupWithCount: "Tasse · {{count}}",
    removeNote: "Retirer",
    lastTasting: "Dernière dégustation",
    notesCount: "{{count}} notes",
  },
}

export default fr
