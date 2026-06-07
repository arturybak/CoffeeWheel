import { act, renderHook } from "@testing-library/react-native"

import type { FlavorNode } from "@/data/flavorWheel"

import { usePracticeSession } from "./usePracticeSession"

const node = (id: string, label: string): FlavorNode => ({
  id,
  label,
  color: "#e04b30",
})

describe("usePracticeSession", () => {
  it("stores a saved tasting path and exposes latestSession", () => {
    const { result } = renderHook(() => usePracticeSession())

    act(() => {
      result.current.saveSession({
        nodes: [node("fruity", "Fruity")],
        labels: ["Fruity"],
        summary: "Fruity",
      })
    })

    expect(result.current.sessions).toHaveLength(1)
    expect(result.current.latestSession?.path.summary).toBe("Fruity")
    expect(result.current.savePulse).toBe(1)
  })

  it("updates latestSession on subsequent saves", () => {
    const { result } = renderHook(() => usePracticeSession())

    act(() => {
      result.current.saveSession({
        nodes: [node("fruity", "Fruity")],
        labels: ["Fruity"],
        summary: "Fruity",
      })
    })

    act(() => {
      result.current.saveSession({
        nodes: [node("fruity", "Fruity"), node("berry", "Berry")],
        labels: ["Fruity", "Berry"],
        summary: "Fruity · Berry",
      })
    })

    expect(result.current.sessions).toHaveLength(2)
    expect(result.current.latestSession?.path.summary).toBe("Fruity · Berry")
    expect(result.current.savePulse).toBe(2)
  })
})
