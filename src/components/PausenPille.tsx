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
      <span className="pause-pille__balken" style={{ transform: `scaleX(${(rest / dauerSek).toFixed(3)})` }} aria-hidden />
      <span className="pause-pille__label">Pause</span>
      <span className="pause-pille__zeit">{mmss(Math.ceil(rest))}</span>
      <button type="button" className="pause-pille__weg" onClick={onEnde}>
        Überspringen
      </button>
    </div>
  )
}
