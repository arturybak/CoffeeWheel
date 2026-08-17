import { Translations } from "./en"

const es: Translations = {
  common: {
    ok: "¡Vale!",
    cancel: "Cancelar",
    back: "Atrás",
  },
  errorScreen: {
    title: "¡Ha habido un error!",
    friendlySubtitle:
      "Esta es la pantalla que verán tus usuarios en el entorno de producción cuando se produzca un error. Te interesará personalizar este mensaje (que se encuentra en `app/i18n/en.ts`) y, probablemente, también el diseño (`app/screens/ErrorScreen`). Si quieres eliminarlo por completo, busca el componente <ErrorBoundary> en `app/app.tsx`.",
    reset: "REINICIAR LA APLICACIÓN",
  },
  emptyStateComponent: {
    generic: {
      heading: "Qué vacío... qué triste",
      content:
        "Aún no se han encontrado datos. Intenta hacer clic en el botón para actualizar o recargar la aplicación.",
      button: "Intentémoslo de nuevo",
    },
  },
  tabs: {
    wheel: "Rueda",
    journal: "Diario",
    account: "Cuenta",
  },
  journalScreen: {
    placeholder: "Las catas guardadas aparecerán aquí.",
    deleteTasting: "Eliminar",
  },
  accountScreen: {
    appearance: {
      title: "Aspecto",
      theme: "Tema",
      system: "Sistema",
      light: "Luz",
      dark: "Oscuro",
    },
    contact: {
      title: "Contacto",
      feedback: "Enviar comentarios",
    },
    pro: {
      title: "A favor",
      comingSoon: "Próximamente",
      label: "Coffee Wheel Pro",
    },
    legal: {
      title: "Aviso legal",
      flavorWheel: "Rueda de sabores del catador de café",
      ccLicense: "Licencia CC BY-NC-ND 4.0",
      privacy: "Política de privacidad",
      licenses: "Licencias de código abierto",
      comingSoon: "Próximamente",
    },
    footer: {
      attribution: "La rueda de sabores para catadores de café de la SCA y la WCR (©2016–2020).",
      license:
        "Bajo licencia Creative Commons Reconocimiento-No comercial-Sin obras derivadas 4.0.",
      version: "Coffee Wheel v{{version}}",
    },
  },
  wheelScreen: {
    title: "Rueda del café",
    subtitle: "Gira la rueda para descubrir las notas de sabor",
    depthBroad: "Amplio",
    depthNarrowing: "Restricción",
    depthSpecific: "Específico",
    goDeeper: "Profundiza más",
    addNote: "Añadir nota",
    commitTasting: "Guardar cata",
    save: "Guardar",
    clear: "Vaciar",
    discardCup: "Descartar taza",
    cupWithCount: "Taza · {{count}}",
    removeNote: "Quitar",
    lastTasting: "Última cata",
    notesCount: "{{count}} notas",
  },
}

export default es
