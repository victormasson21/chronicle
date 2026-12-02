import { useLayoutEffect, useState } from "react"
import { flushSync } from "react-dom"

const STORAGE_KEY = "night-mode"

export function useNightMode(): readonly [night: boolean, toggleNight: () => void] {
  const [night, setNight] = useState(() => localStorage.getItem(STORAGE_KEY) === "true")

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = night ? "night" : "day"
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", getComputedStyle(root).getPropertyValue("--ground"))
    localStorage.setItem(STORAGE_KEY, String(night))
  }, [night])

  function toggleNight(): void {
    const flip = (): void => flushSync(() => setNight((current) => !current))
    if ("startViewTransition" in document) {
      document.startViewTransition(flip)
    } else {
      flip()
    }
  }

  return [night, toggleNight]
}
