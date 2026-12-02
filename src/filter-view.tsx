import type { JSX } from "react"
import styles from "./filter-view.module.css"
import type { YearOption } from "./filters"

type Props = {
  readonly options: readonly YearOption[]
  readonly selected: string | undefined
  readonly onPick: (year: string) => void
}

export function FilterView({ options, selected, onPick }: Props): JSX.Element {
  return (
    <nav className={styles.view} aria-label="Contents">
      <p className={styles.label}>Contents</p>
      {options.map(({ year, count }) => (
        <button
          key={year}
          type="button"
          className={styles.row}
          aria-pressed={year === selected}
          onClick={() => onPick(year)}
        >
          <span className={styles.name}>{year}</span>
          <span className={styles.leader} />
          <span className={styles.description}>{count} clippings</span>
          {year === selected && <span className={styles.marker}>●</span>}
        </button>
      ))}
      <button type="button" className={styles.row} disabled>
        <span className={styles.name}>Favourites</span>
        <span className={styles.leader} />
        <span className={styles.description}>Coming soon</span>
      </button>
    </nav>
  )
}
