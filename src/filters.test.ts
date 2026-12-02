import { describe, expect, it } from "vitest"
import { yearOptions } from "./filters"
import type { Snippet } from "./snippet"

const snippetLogged = (year: string | null, id: string): Snippet => ({
  id,
  title: "t",
  type: "Excerpt",
  year,
  publication: null,
  source: null,
  date: null,
  tags: [],
  text: "body",
})

describe("yearOptions", () => {
  it("counts snippets per year, newest year first", () => {
    const snippets = [
      snippetLogged("2024", "a"),
      snippetLogged("2026", "b"),
      snippetLogged("2025", "c"),
      snippetLogged("2026", "d"),
    ]
    expect(yearOptions(snippets)).toEqual([
      { year: "2026", count: 2 },
      { year: "2025", count: 1 },
      { year: "2024", count: 1 },
    ])
  })

  it("leaves out snippets with no year", () => {
    expect(yearOptions([snippetLogged(null, "a")])).toEqual([])
  })
})
