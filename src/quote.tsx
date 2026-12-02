import { useEffect, useLayoutEffect, useRef, type JSX } from "react"
import { splitLead } from "./lead"
import styles from "./quote.module.css"
import type { Snippet } from "./snippet"
import transitions from "./transitions.module.css"
import { useDissolveFallback } from "./use-dissolve-fallback"

type Props = {
  readonly snippet: Snippet
  readonly returning: boolean
  readonly onExhausted: () => void
  readonly onBack: (() => void) | undefined
}

const COMMA = (
  <>
    <circle r="110" />
    <path d="M -110 0 C -110 -150 -10 -250 120 -280 L 130 -230 C 40 -200 -10 -130 -20 -100 Z" />
  </>
)

export function Quote({ snippet, returning, onExhausted, onBack }: Props): JSX.Element {
  const scrollerRef = useRef<HTMLElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const startRef = useRef<HTMLDivElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  useDissolveFallback(scrollerRef, sectionRef)
  const { lead, body } = splitLead(snippet.text)

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    const section = sectionRef.current
    if (scroller && section) {
      scroller.scrollTop = section.offsetTop
    }
  }, [])

  useEffect(() => {
    const scroller = scrollerRef.current
    const start = startRef.current
    const end = endRef.current
    if (!scroller || !end) {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting && target === end) {
            onExhausted()
          } else if (isIntersecting) {
            onBack?.()
          }
        }
      },
      { root: scroller, threshold: 1 },
    )
    observer.observe(end)
    if (start) {
      observer.observe(start)
    }
    return () => observer.disconnect()
  }, [onExhausted, onBack])

  return (
    <main ref={scrollerRef} className={`${styles.scroller} ${returning ? transitions.appearBack : transitions.appear}`}>
      {onBack && (
        <>
          <div ref={startRef} className={styles.edge} />
          <div className={styles.backRunway} />
        </>
      )}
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
      <div ref={endRef} className={styles.edge} />
    </main>
  )
}
