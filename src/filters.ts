import type { Snippet } from "./snippet"

export type YearOption = {
  readonly year: string
  readonly count: number
}

export function yearOptions(snippets: readonly Snippet[]): readonly YearOption[] {
  const counts = new Map<string, number>()
  for (const { year } of snippets) {
    if (year !== null) {
      counts.set(year, (counts.get(year) ?? 0) + 1)
    }
  }
  return [...counts]
    .map(([year, count]) => ({ year, count }))
    .toSorted((a, b) => b.year.localeCompare(a.year))
}
