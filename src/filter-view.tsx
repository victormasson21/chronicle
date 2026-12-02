import type { JSX } from "react"
import styles from "./filter-view.module.css"
import type { YearOption } from "./filters"

type Props = {
  readonly options: readonly YearOption[]
  readonly selected: string | undefined
  readonly onPick: (year: string) => void
  readonly night: boolean
  readonly onToggleNight: () => void
}

export function FilterView({ options, selected, onPick, night, onToggleNight }: Props): JSX.Element {
  return (
    <>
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
            {year === selected && <span className={styles.marker} />}
          </button>
        ))}
        <div className={`${styles.row} ${styles.unavailable}`}>
          <span className={styles.name}>Favourites</span>
          <span className={styles.leader} />
          <span className={styles.description}>Coming soon</span>
        </div>
      </nav>
      <div className={styles.nightRow}>
        <span id="night-mode-label" className={styles.nightLabel}>
          Night mode
        </span>
        <button
          type="button"
          role="switch"
          className={styles.switch}
          aria-checked={night}
          aria-labelledby="night-mode-label"
          onClick={onToggleNight}
        >
          <span className={styles.track}>
            <span className={styles.knob} />
          </span>
        </button>
      </div>
    </>
  )
}
