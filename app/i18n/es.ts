import { Translations } from "./en"

const es: Translations = {
  common: {
    ok: "OK",
    cancel: "Cancelar",
    back: "Volver",
  },
  errorScreen: {
    title: "¡Algo salió mal!",
    friendlySubtitle:
      "Esta es la pantalla que verán tus usuarios en producción cuando haya un error. Vas a querer personalizar este mensaje (que está ubicado en `app/i18n/es.ts`) y probablemente también su diseño (`app/screens/ErrorScreen`). Si quieres eliminarlo completamente, revisa `app/app.tsx` y el componente <ErrorBoundary>.",
    reset: "REINICIA LA APP",
  },
  emptyStateComponent: {
    generic: {
      heading: "Muy vacío... muy triste",
      content:
        "No se han encontrado datos por el momento. Intenta darle clic en el botón para refrescar o recargar la app.",
      button: "Intentemos de nuevo",
    },
  },
  tabs: {
    wheel: "Rueda",
    journal: "Diario",
    account: "Cuenta",
  },
  journalScreen: {
    placeholder: "Tus sesiones de cata aparecerán aquí.",
  },
  accountScreen: {
    appearance: {
      title: "Apariencia",
      theme: "Tema",
      system: "Sistema",
      light: "Claro",
      dark: "Oscuro",
    },
    contact: {
      title: "Contacto",
      feedback: "Enviar comentarios",
    },
    pro: {
      title: "Pro",
      label: "Coffee Wheel Pro",
      comingSoon: "Próximamente",
    },
    legal: {
      title: "Legal",
      flavorWheel: "Coffee Taster's Flavor Wheel",
      ccLicense: "Licencia CC BY-NC-ND 4.0",
      privacy: "Política de privacidad",
      licenses: "Licencias de código abierto",
      comingSoon: "Próximamente",
    },
    footer: {
      version: "Coffee Wheel v{{version}}",
      attribution: "The Coffee Taster's Flavor Wheel de SCA y WCR (©2016–2020).",
      license: "Licenciado bajo Creative Commons Attribution-NonCommercial-NoDerivatives 4.0.",
    },
  },
  wheelScreen: {
    title: "Rueda del café",
    subtitle: "Gira para descubrir las notas de sabor",
    depthBroad: "Amplio",
    depthNarrowing: "Restricción",
    depthSpecific: "Específico",
    goDeeper: "Profundiza",
    saveToSession: "Guardar en la sesión",
    lastSession: "Última sesión",
  },
}

export default es
