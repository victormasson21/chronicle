import type { JSX } from "react"
import styles from "./bottom-bar.module.css"
import { PublicationIcon } from "./publication-icon"
import { formatDate, type Snippet } from "./snippet"

type Props = {
  readonly snippet: Snippet
}

export function BottomBar({ snippet }: Props): JSX.Element {
  const { publication, source, date } = snippet
  return (
    <footer className={styles.bar}>
      {publication && <PublicationIcon key={snippet.id} publication={publication} source={source} />}
      <div className={styles.source}>
        {publication &&
          (source ? (
            <a className={styles.link} href={source} target="_blank" rel="noopener">
              {publication}
            </a>
          ) : (
            <span className={styles.name}>{publication}</span>
          ))}
        {date && <span className={styles.date}>{formatDate(date)}</span>}
      </div>
      <button type="button" className={styles.save} aria-label="Add to favourites" disabled>
        <svg className={styles.heart} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" />
        </svg>
      </button>
    </footer>
  )
}
