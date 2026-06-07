import { act, renderHook } from "@testing-library/react-native"

import type { FlavorNode } from "@/data/flavorWheel"

import { TOAST_VISIBLE_MS, usePracticeSession } from "./usePracticeSession"

const node = (id: string, label: string): FlavorNode => ({
  id,
  label,
  color: "#e04b30",
})

describe("usePracticeSession", () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it("stores a saved tasting path and exposes toast message", () => {
    const { result } = renderHook(() => usePracticeSession())

    act(() => {
      result.current.saveSession({
        nodes: [node("fruity", "Fruity")],
        labels: ["Fruity"],
        summary: "Fruity",
      })
    })

    expect(result.current.sessions).toHaveLength(1)
    expect(result.current.sessions[0].path.summary).toBe("Fruity")
    expect(result.current.toastMessage).toBe("Fruity")
  })

  it("clears toast message after TOAST_VISIBLE_MS", () => {
    const { result } = renderHook(() => usePracticeSession())

    act(() => {
      result.current.saveSession({
        nodes: [node("fruity", "Fruity")],
        labels: ["Fruity"],
        summary: "Fruity",
      })
    })

    act(() => {
      jest.advanceTimersByTime(TOAST_VISIBLE_MS)
    })

    expect(result.current.toastMessage).toBeNull()
  })
})
