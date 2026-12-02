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
  readonly sequence: number
}

export function App(): JSX.Element {
  const [year, setYear] = useState(YEAR_OPTIONS[0]?.year)
  const [filterOpen, setFilterOpen] = useState(false)
  const [view, setView] = useState<View>({ snippet: undefined, sequence: 0 })
  const [night, toggleNight] = useNightMode()

  const showNext = useCallback((): void => {
    const pool = SNIPPETS.filter((candidate) => candidate.year === year)
    void nextSnippet(pool, seenStore, Date.now(), Math.random).then((snippet) =>
      setView((current) => ({ snippet, sequence: current.sequence + 1 })),
    )
  }, [year])

  useEffect(showNext, [showNext])

  function pickYear(picked: string): void {
    setYear(picked)
    setFilterOpen(false)
  }

  const { snippet, sequence } = view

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
          <Quote key={sequence} snippet={snippet} onExhausted={showNext} />
          <BottomBar snippet={snippet} />
        </>
      ) : (
        <p className={styles.empty}>Nothing here yet.</p>
      )}
    </div>
  )
}
