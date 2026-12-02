import { useEffect, useRef, type JSX } from "react"
import { splitLead } from "./lead"
import styles from "./quote.module.css"
import type { Snippet } from "./snippet"
import transitions from "./transitions.module.css"
import { useDissolveFallback } from "./use-dissolve-fallback"

type Props = {
  readonly snippet: Snippet
  readonly onExhausted: () => void
}

const COMMA = (
  <>
    <circle r="110" />
    <path d="M -110 0 C -110 -150 -10 -250 120 -280 L 130 -230 C 40 -200 -10 -130 -20 -100 Z" />
  </>
)

export function Quote({ snippet, onExhausted }: Props): JSX.Element {
  const scrollerRef = useRef<HTMLElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  useDissolveFallback(scrollerRef, sectionRef)
  const { lead, body } = splitLead(snippet.text)

  useEffect(() => {
    const scroller = scrollerRef.current
    const end = endRef.current
    if (!scroller || !end) {
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          onExhausted()
        }
      },
      { root: scroller, threshold: 1 },
    )
    observer.observe(end)
    return () => observer.disconnect()
  }, [onExhausted])

  return (
    <main ref={scrollerRef} className={`${styles.scroller} ${transitions.appear}`}>
      <section ref={sectionRef} className={`${styles.section} ${transitions.dissolve}`}>
        <svg className={styles.mark} viewBox="0 0 440 390" aria-hidden="true">
          <g transform="translate(110 280)">
            {COMMA}
            <g transform="translate(200 0)">{COMMA}</g>
          </g>
        </svg>
        {lead && <p className={styles.lead}>{lead}</p>}
        {body && <p className={styles.body}>{body}</p>}
        <div className={styles.chevron} aria-hidden="true" />
      </section>
      <div className={styles.runway} />
      <div ref={endRef} className={styles.end} />
    </main>
  )
}
