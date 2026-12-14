import { useEffect, useState } from 'react'
import { mmss } from '../timer/format'

type Props = { ende: number; dauerSek: number; onEnde: () => void }

/** Satzpause unten: zählt bis zum Zeitstempel `ende` herunter, lässt sich überspringen. */
export function PausenPille({ ende, dauerSek, onEnde }: Props) {
  const [jetzt, setJetzt] = useState(Date.now)
  useEffect(() => {
    const t = setInterval(() => setJetzt(Date.now()), 250)
    return () => clearInterval(t)
  }, [])
  const rest = Math.max(0, (ende - jetzt) / 1000)
  useEffect(() => {
    if (rest <= 0) onEnde()
  }, [rest, onEnde])

  return (
    <div className="pause-pille" role="status">
      <svg className="pause-pille__ring" viewBox="0 0 36 36" aria-hidden>
        <circle className="pause-pille__spur" cx="18" cy="18" r="15" />
        <circle className="pause-pille__rest" cx="18" cy="18" r="15" pathLength={100} strokeDasharray="100" strokeDashoffset={(100 - (rest / dauerSek) * 100).toFixed(2)} />
      </svg>
      <span className="pause-pille__label">Pause</span>
      <span className="pause-pille__zeit">{mmss(Math.ceil(rest))}</span>
      <button type="button" className="pause-pille__weg" onClick={onEnde}>
        Überspringen
      </button>
    </div>
  )
}
