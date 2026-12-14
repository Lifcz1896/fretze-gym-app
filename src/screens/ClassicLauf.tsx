import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { SatzListe, satzText } from '../components/SatzListe'
import { ZahlFeld } from '../components/ZahlFeld'
import { uebung } from '../data/catalog'
import { neueId } from '../data/db'
import { beendeSession, letzteSaetze, speichereSatz } from '../data/saetze'
import type { Satz } from '../data/types'
import type { Start } from './WorkoutUebersicht'

export type ClassicErgebnis = { dauerSek: number; saetze: number; bewegtKg: number }

type Erfasst = { gewichtKg: number; wiederholungen: number }

type Props = {
  start: Start
  onFertig: (e: ClassicErgebnis) => void
  onAbbruch: () => void // ohne gespeicherten Satz
}

const STANDARD_WDH = 10

/** Geführtes Training Classic: Übung für Übung, Satz für Satz. Jeder Satz wird sofort gespeichert. */
export function ClassicLauf({ start, onFertig, onAbbruch }: Props) {
  const { uebungIds } = start
  const session = useRef({ id: neueId(), art: 'classic' as const, start: Date.now(), uebungIds, workoutId: start.workoutId })
  const [index, setIndex] = useState(0)
  const [geplant, setGeplant] = useState(start.sets)
  const [erfasst, setErfasst] = useState<Erfasst[][]>(() => uebungIds.map(() => []))
  const [letzte, setLetzte] = useState<Satz[]>([])
  const [gewicht, setGewicht] = useState(0)
  const [wdh, setWdh] = useState(STANDARD_WDH)
  const [frageBeenden, setFrageBeenden] = useState(false)
  const [speichert, setSpeichert] = useState(false)

  const id = uebungIds[index]
  const u = uebung(id)
  const kg = !!u?.koerpergewicht
  const fertigHier = erfasst[index]
  const satzNr = fertigHier.length + 1
  const alleErledigt = fertigHier.length >= geplant[index]
  const letzteUebung = index === uebungIds.length - 1

  // Beim Wechsel der Übung: letztes Mal laden und Felder damit vorausfüllen
  useEffect(() => {
    let aktiv = true
    void letzteSaetze(id, session.current.id).then((l) => {
      if (!aktiv) return
      setLetzte(l)
      setGewicht(l[0]?.gewichtKg ?? 0)
      setWdh(l[0]?.wiederholungen ?? STANDARD_WDH)
    })
    return () => {
      aktiv = false
    }
  }, [id])

  const vergleich = letzte[satzNr - 1] ?? letzte[letzte.length - 1]

  async function satzSpeichern() {
    setSpeichert(true)
    await speichereSatz(session.current, { uebungId: id, nummer: satzNr, gewichtKg: gewicht, wiederholungen: wdh })
    setErfasst((alt) => alt.map((liste, i) => (i === index ? [...liste, { gewichtKg: gewicht, wiederholungen: wdh }] : liste)))
    setSpeichert(false)
  }

  async function abschliessen() {
    const alle = erfasst.flat()
    if (alle.length === 0) return onAbbruch()
    const ende = Date.now()
    await beendeSession(session.current.id, ende)
    onFertig({
      dauerSek: (ende - session.current.start) / 1000,
      saetze: alle.length,
      bewegtKg: alle.reduce((s, x) => s + x.gewichtKg * x.wiederholungen, 0),
    })
  }

  const weiter = () => (letzteUebung ? void abschliessen() : setIndex((i) => i + 1))
  const plusSatz = () => setGeplant((g) => g.map((n, i) => (i === index ? Math.max(n, fertigHier.length) + 1 : n)))

  return (
    <div className="lauf">
      <Button variante="text" className="zurueck" onClick={() => (frageBeenden ? void abschliessen() : setFrageBeenden(true))}>
        {frageBeenden ? 'Wirklich beenden?' : 'Beenden'}
      </Button>
      <p className="label">
        Übung {index + 1} von {uebungIds.length}
      </p>
      <h1 className="title">{u?.name ?? id}</h1>
      <p className="label">
        {alleErledigt ? `${fertigHier.length} ${fertigHier.length === 1 ? 'Satz' : 'Sätze'} erledigt` : `Satz ${satzNr} von ${geplant[index]}`}
      </p>
      {vergleich && (
        <p className="label">Letztes Mal: {satzText(vergleich.gewichtKg, vergleich.wiederholungen, kg)}</p>
      )}

      {!alleErledigt && (
        <div className="liste">
          <ZahlFeld label={kg ? 'Zusatz kg' : 'kg'} wert={gewicht} min={0} max={500} schritt={2.5} dezimal onWechsel={setGewicht} />
          <ZahlFeld label="Wiederholungen" wert={wdh} min={1} max={100} schritt={1} onWechsel={setWdh} />
        </div>
      )}

      <SatzListe saetze={fertigHier} koerpergewicht={kg} />

      <div className="lauf__knoepfe">
        {alleErledigt ? (
          <>
            <Button variante="text" onClick={plusSatz}>
              + Satz
            </Button>
            <Button onClick={weiter}>{letzteUebung ? 'Training abschliessen' : 'Nächste Übung'}</Button>
          </>
        ) : (
          <>
            <Button variante="text" onClick={weiter}>
              {letzteUebung ? 'Training abschliessen' : 'Nächste Übung'}
            </Button>
            <Button disabled={speichert} onClick={() => void satzSpeichern()}>
              Satz speichern
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
