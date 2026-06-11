import { useCallback, useState } from "react"

import type { TastingPath } from "../utils/buildTastingPath"

export interface SavedSession {
  id: string
  path: TastingPath
  savedAt: number
}

export function usePracticeSession() {
  const [sessions, setSessions] = useState<SavedSession[]>([])
  const [savePulse, setSavePulse] = useState(0)

  const latestSession = sessions.at(-1) ?? null

  const saveSession = useCallback((path: TastingPath) => {
    setSessions((prev) => [...prev, { id: `${Date.now()}`, path, savedAt: Date.now() }])
    setSavePulse((n) => n + 1)
  }, [])

  return { sessions, latestSession, saveSession, savePulse }
}
