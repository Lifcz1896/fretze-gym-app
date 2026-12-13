import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Hinweis } from '../components/Hinweis'
import { TimerAnzeige } from '../components/TimerAnzeige'
import { type Abschnitt, type TimerKonfig, faelligeEreignisse, planen, stand, Uhr, zeitpunkte } from '../timer/engine'
import { mmss } from '../timer/format'
import { spiele } from '../timer/sounds'
import { bildschirmAnlassen, bildschirmFreigeben } from '../timer/wakeLock'

type Props = {
  konfig: TimerKonfig
  /** Übungsnamen für Interval/Mobility; ohne Namen wird „Übung 3“ angezeigt. */
  namen?: string[]
  onFertig: (info: { start: number; ende: number }) => void
  onAbbruch: () => void
}

export function TimerLauf({ konfig, namen, onFertig, onAbbruch }: Props) {
  const plan = useMemo(() => planen(konfig), [konfig])
  const toene = useMemo(() => zeitpunkte(plan), [plan])
  const uhr = useRef(new Uhr())
  const letzteMs = useRef(0)
  const startZeit = useRef(0)
  const [ms, setMs] = useState(0)
  const [pausiert, setPausiert] = useState(false)
  const [wakeLockOk, setWakeLockOk] = useState(true)
  const [warWeg, setWarWeg] = useState(false)
  const [frageBeenden, setFrageBeenden] = useState(false)

  const name = (u: number) => namen?.[u - 1] ?? `Übung ${u}`

  // Start: Uhr, Wake Lock
  useEffect(() => {
    uhr.current.start(Date.now())
    startZeit.current = Date.now()
    void bildschirmAnlassen().then(setWakeLockOk)
    return () => void bildschirmFreigeben()
  }, [])

  // Anzeige auffrischen und fällige Töne spielen
  useEffect(() => {
    let raf = 0
    const tick = () => {
      const jetzt = uhr.current.vergangen(Date.now())
      for (const e of faelligeEreignisse(toene, letzteMs.current, jetzt)) spiele(e)
      letzteMs.current = jetzt
      setMs(jetzt)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [toene])

  // Rückkehr aus dem Hintergrund: kurzer Hinweis
  useEffect(() => {
    let t: number | undefined
    const sichtbar = () => {
      if (document.visibilityState !== 'visible') return
      setWarWeg(true)
      clearTimeout(t)
      t = window.setTimeout(() => setWarWeg(false), 5000)
    }
    document.addEventListener('visibilitychange', sichtbar)
    return () => {
      document.removeEventListener('visibilitychange', sichtbar)
      clearTimeout(t)
    }
  }, [])

  const st = stand(plan, ms)

  // Fertig
  useEffect(() => {
    // Trainingsbeginn = Ende des Countdowns
    if (st.fertig) onFertig({ start: startZeit.current + (plan[0]?.phase === 'countdown' ? plan[0].dauerMs : 0), ende: Date.now() })
  }, [st.fertig, onFertig, plan])

  // Rückfrage „Beenden“ nach 4 s zurücksetzen
  useEffect(() => {
    if (!frageBeenden) return
    const t = setTimeout(() => setFrageBeenden(false), 4000)
    return () => clearTimeout(t)
  }, [frageBeenden])

  if (st.fertig || !st.abschnitt) return null
  const a = st.abschnitt

  const beschreibe = (b: Abschnitt | null): string => {
    if (!b) return 'Danach: Geschafft'
    if (b.phase === 'belastung') return `Danach: ${name(b.uebung)}`
    if (b.phase === 'pause') return `Danach: Pause ${mmss(b.dauerMs / 1000)}`
    return `Danach: Rundenpause ${mmss(b.dauerMs / 1000)}`
  }

  let aktuell: string
  let danach = beschreibe(st.naechster)
  if (a.phase === 'belastung') aktuell = name(a.uebung)
  else if (a.phase === 'countdown') {
    aktuell = name(1)
    danach = `Runde 1 von ${konfig.runden}`
  } else {
    const n = st.naechster
    aktuell = n ? `Gleich: ${name(n.uebung)}` : ''
    danach = n ? `Runde ${n.runde} von ${konfig.runden}` : beschreibe(n)
  }

  const restSek = Math.ceil(st.restMs / 1000)
  const umschalten = () => {
    const jetzt = Date.now()
    if (uhr.current.pausiert) uhr.current.fortsetzen(jetzt)
    else uhr.current.pausieren(jetzt)
    setPausiert(uhr.current.pausiert)
  }

  return (
    <div className="lauf">
      {!wakeLockOk && <Hinweis>Der Bildschirm bleibt nicht von selbst an. Nicht sperren, sonst keine Töne.</Hinweis>}
      {warWeg && <Hinweis>Du warst kurz weg. Der Timer lief weiter.</Hinweis>}
      <TimerAnzeige
        phase={a.phase}
        rest={a.phase === 'countdown' ? String(restSek) : mmss(restSek)}
        fortschritt={st.fortschritt}
        oben={
          a.phase === 'countdown'
            ? ['', '']
            : [`Runde ${a.runde} / ${konfig.runden}`, `Übung ${a.uebung} / ${konfig.uebungen}`]
        }
        aktuell={aktuell}
        danach={danach}
      />
      <div className="lauf__knoepfe">
        <Button onClick={umschalten}>{pausiert ? 'Weiter' : 'Pause'}</Button>
        <Button
          variante="sekundaer"
          onClick={() => (frageBeenden ? onAbbruch() : setFrageBeenden(true))}
        >
          {frageBeenden ? 'Wirklich beenden?' : 'Beenden'}
        </Button>
      </div>
    </div>
  )
}
