import { useEffect, useRef, useState } from 'react'
import { ZurueckKnopf } from './ZurueckKnopf'

type Props = { titel: string; oberzeile?: string; onZurueck?: () => void }

const SCHWELLEN = Array.from({ length: 11 }, (_, i) => i / 10)

/**
 * Grosser Seitentitel. Scrollt er nach oben weg, blendet eine schmale,
 * unscharfe Kopfleiste mit dem Titel (und dem Zurück-Knopf) ein.
 */
export function GrosserTitel({ titel, oberzeile, onZurueck }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [sichtbar, setSichtbar] = useState(1)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const beob = new IntersectionObserver(
      ([e]) => setSichtbar(e.boundingClientRect.top > 0 ? 1 : e.intersectionRatio),
      { threshold: SCHWELLEN },
    )
    beob.observe(el)
    return () => beob.disconnect()
  }, [])

  const leiste = 1 - sichtbar
  return (
    <>
      <div
        className="kopfleiste"
        style={{ opacity: leiste, pointerEvents: leiste > 0.5 ? 'auto' : 'none' }}
        aria-hidden={leiste < 0.5 || undefined}
      >
        {onZurueck && (
          <span className="kopfleiste__zurueck">
            <ZurueckKnopf onClick={onZurueck} versteckt={leiste < 0.5} />
          </span>
        )}
        <span className="kopfleiste__titel">{titel}</span>
      </div>
      {onZurueck && <ZurueckKnopf onClick={onZurueck} versteckt={leiste >= 0.5} />}
      {oberzeile && <p className="label">{oberzeile}</p>}
      <h1
        ref={ref}
        className="title title--gross"
        style={{ opacity: sichtbar, transform: `translateY(${(-leiste * 8).toFixed(1)}px)` }}
      >
        {titel}
      </h1>
    </>
  )
}
