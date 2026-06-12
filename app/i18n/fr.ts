import { Translations } from "./en"

const fr: Translations = {
  common: {
    ok: "OK !",
    cancel: "Annuler",
    back: "Retour",
  },
  errorScreen: {
    title: "Quelque chose s'est mal passé !",
    friendlySubtitle:
      "C'est l'écran que vos utilisateurs verront en production lorsqu'une erreur sera lancée. Vous voudrez personnaliser ce message (situé dans `app/i18n/fr.ts`) et probablement aussi la mise en page (`app/screens/ErrorScreen`). Si vous voulez le supprimer complètement, vérifiez `app/app.tsx` pour le composant <ErrorBoundary>.",
    reset: "RÉINITIALISER L'APPLICATION",
  },
  emptyStateComponent: {
    generic: {
      heading: "Si vide... si triste",
      content:
        "Aucune donnée trouvée pour le moment. Essayez de cliquer sur le bouton pour rafraîchir ou recharger l'application.",
      button: "Essayons à nouveau",
    },
  },
  tabs: {
    wheel: "Roue",
    journal: "Journal",
    account: "Compte",
  },
  journalScreen: {
    placeholder: "Vos sessions de dégustation apparaîtront ici.",
  },
  accountScreen: {
    placeholder: "Paramètres et préférences bientôt disponibles.",
  },
  wheelScreen: {
    title: "Roue du café",
    subtitle: "Faites tourner pour découvrir les notes aromatiques",
    depthBroad: "Large",
    depthNarrowing: "Restriction",
    depthSpecific: "Spécifique",
    goDeeper: "Approfondir",
    saveToSession: "Enregistrer dans la session",
    lastSession: "Dernière session",
  },
}

export default fr
