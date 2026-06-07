import { useCallback, useEffect, useState } from "react"

import type { TastingPath } from "../utils/buildTastingPath"

export const TOAST_VISIBLE_MS = 2_200

export interface SavedSession {
  id: string
  path: TastingPath
  savedAt: number
}

export function usePracticeSession() {
  const [sessions, setSessions] = useState<SavedSession[]>([])
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [savePulse, setSavePulse] = useState(0)

  const saveSession = useCallback((path: TastingPath) => {
    setSessions((prev) => [...prev, { id: `${Date.now()}`, path, savedAt: Date.now() }])
    setToastMessage(path.summary)
    setSavePulse((n) => n + 1)
  }, [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(null), TOAST_VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [toastMessage])

  return { sessions, toastMessage, saveSession, savePulse }
}
