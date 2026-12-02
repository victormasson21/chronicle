import { useCallback, useEffect, useState, type JSX } from "react"
import styles from "./app.module.css"
import { BottomBar } from "./bottom-bar"
import { FilterView } from "./filter-view"
import { yearOptions } from "./filters"
import { nextSnippet } from "./pick"
import { Quote } from "./quote"
import { SNIPPETS, type Snippet } from "./snippet"
import { localStore } from "./storage"
import { useNightMode } from "./use-night-mode"

const seenStore = localStore<number>("seen")
const YEAR_OPTIONS = yearOptions(SNIPPETS)

type View = {
  readonly snippet: Snippet | undefined
  readonly past: readonly Snippet[]
  readonly returning: boolean
  readonly sequence: number
}

export function App(): JSX.Element {
  const [year, setYear] = useState(YEAR_OPTIONS[0]?.year)
  const [filterOpen, setFilterOpen] = useState(false)
  const [view, setView] = useState<View>({ snippet: undefined, past: [], returning: false, sequence: 0 })
  const [night, toggleNight] = useNightMode()

  const showNext = useCallback((): void => {
    const pool = SNIPPETS.filter((candidate) => candidate.year === year)
    void nextSnippet(pool, seenStore, Date.now(), Math.random).then((snippet) =>
      setView((current) => ({
        snippet,
        past: current.snippet ? [...current.past, current.snippet] : current.past,
        returning: false,
        sequence: current.sequence + 1,
      })),
    )
  }, [year])

  const showPrevious = useCallback((): void => {
    setView((current) => ({
      snippet: current.past.at(-1),
      past: current.past.slice(0, -1),
      returning: true,
      sequence: current.sequence + 1,
    }))
  }, [])

  useEffect(showNext, [showNext])

  function pickYear(picked: string): void {
    setYear(picked)
    setFilterOpen(false)
  }

  const { snippet, past, returning, sequence } = view

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Chronicle</h1>
        <button
          type="button"
          className={styles.filterButton}
          aria-expanded={filterOpen}
          aria-label={filterOpen ? undefined : `Year filter, ${year}`}
          onClick={() => setFilterOpen((open) => !open)}
        >
          {filterOpen ? (
            "Close"
          ) : (
            <>
              {year}
              <svg className={styles.chevron} viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </>
          )}
        </button>
      </header>
      {filterOpen ? (
        <FilterView
          options={YEAR_OPTIONS}
          selected={year}
          onPick={pickYear}
          night={night}
          onToggleNight={toggleNight}
        />
      ) : snippet ? (
        <>
          <Quote
            key={sequence}
            snippet={snippet}
            returning={returning}
            onExhausted={showNext}
            onBack={past.length > 0 ? showPrevious : undefined}
          />
          <BottomBar snippet={snippet} />
        </>
      ) : (
        <p className={styles.empty}>Nothing here yet.</p>
      )}
    </div>
  )
}
