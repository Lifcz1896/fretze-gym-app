import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { satzText } from '../components/SatzListe'
import { SatzGruppe } from '../components/SatzGruppe'
import { PausenPille } from '../components/PausenPille'
import { ZurueckKnopf } from '../components/ZurueckKnopf'
import { mmss } from '../timer/format'
import { ZahlFeld } from '../components/ZahlFeld'
import { uebung } from '../data/catalog'
import { neueId } from '../data/db'
import { aendereSatz, beendeSession, letzteSaetze, speichereSatz } from '../data/saetze'
import type { Satz } from '../data/types'
import type { Start } from './WorkoutUebersicht'

export type ClassicErgebnis = { sessionId: string; name?: string; dauerSek: number; saetze: number; bewegtKg: number }

type Erfasst = { id: string; gewichtKg: number; wiederholungen: number }

type Props = {
  start: Start
  onFertig: (e: ClassicErgebnis) => void
  onAbbruch: () => void // ohne gespeicherten Satz
}

const STANDARD_WDH = 10
const SATZPAUSE = 90 // Sekunden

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
  const [bearbeite, setBearbeite] = useState<number | null>(null) // Index des Satzes, der geändert wird
  const [pauseBis, setPauseBis] = useState<number | null>(null) // Zeitstempel, bis wann die Satzpause läuft
  const pauseEnde = useCallback(() => setPauseBis(null), [])
  const erfasstRef = useRef(erfasst)
  erfasstRef.current = erfasst

  const id = uebungIds[index]
  const u = uebung(id)
  const kg = !!u?.koerpergewicht
  const fertigHier = erfasst[index]
  const satzNr = fertigHier.length + 1
  const alleErledigt = fertigHier.length >= geplant[index]
  const letzteUebung = index === uebungIds.length - 1

  // Beim Wechsel der Übung: letztes Mal laden und Felder vorausfüllen
  // (mit dem letzten Satz von heute, sonst mit dem ersten vom letzten Mal)
  useEffect(() => {
    let aktiv = true
    setBearbeite(null)
    void letzteSaetze(id, session.current.id).then((l) => {
      if (!aktiv) return
      setLetzte(l)
      const vorlage = erfasstRef.current[index].at(-1) ?? l[0]
      setGewicht(vorlage?.gewichtKg ?? 0)
      setWdh(vorlage?.wiederholungen ?? STANDARD_WDH)
    })
    return () => {
      aktiv = false
    }
  }, [id, index])

  const vergleich = letzte[bearbeite ?? satzNr - 1] ?? letzte[letzte.length - 1]

  async function satzSpeichern() {
    setSpeichert(true)
    const satz = await speichereSatz(session.current, { uebungId: id, nummer: satzNr, gewichtKg: gewicht, wiederholungen: wdh })
    setErfasst((alt) => alt.map((liste, i) => (i === index ? [...liste, { id: satz.id, gewichtKg: gewicht, wiederholungen: wdh }] : liste)))
    setSpeichert(false)
    // Satzpause, ausser nach dem allerletzten geplanten Satz
    if (!(letzteUebung && satzNr >= geplant[index])) setPauseBis(Date.now() + SATZPAUSE * 1000)
  }

  async function aendernStarten(i: number) {
    // Offene Änderung zuerst speichern, auch wenn ein anderer Satz angetippt wird
    if (bearbeite !== null) await aenderungSpeichern()
    if (bearbeite === i) return
    setBearbeite(i)
    setGewicht(fertigHier[i].gewichtKg)
    setWdh(fertigHier[i].wiederholungen)
  }

  function aendernAbbrechen() {
    setBearbeite(null)
    const l = fertigHier.at(-1)
    if (l) {
      setGewicht(l.gewichtKg)
      setWdh(l.wiederholungen)
    }
  }

  async function aenderungSpeichern() {
    if (bearbeite === null) return
    setSpeichert(true)
    const satz = fertigHier[bearbeite]
    await aendereSatz(satz.id, { gewichtKg: gewicht, wiederholungen: wdh })
    setErfasst((alt) =>
      alt.map((liste, i) => (i === index ? liste.map((x, j) => (j === bearbeite ? { ...x, gewichtKg: gewicht, wiederholungen: wdh } : x)) : liste)),
    )
    setBearbeite(null)
    setSpeichert(false)
  }

  async function abschliessen() {
    const alle = erfasst.flat()
    if (alle.length === 0) return onAbbruch()
    const ende = Date.now()
    await beendeSession(session.current.id, ende)
    onFertig({
      sessionId: session.current.id,
      name: start.name,
      dauerSek: (ende - session.current.start) / 1000,
      saetze: alle.length,
      bewegtKg: alle.reduce((s, x) => s + x.gewichtKg * x.wiederholungen, 0),
    })
  }

  const weiter = () => (letzteUebung ? void abschliessen() : setIndex((i) => i + 1))
  const plusSatz = () => setGeplant((g) => g.map((n, i) => (i === index ? Math.max(n, fertigHier.length) + 1 : n)))

  const fortschritt = (i: number) => (i < index ? 1 : i > index ? 0 : Math.min(1, fertigHier.length / Math.max(1, geplant[index])))
  const felder = (
    <div className="satz__eingabe">
      <ZahlFeld label={kg ? 'Zusatz kg' : 'kg'} wert={gewicht} min={0} max={500} schritt={2.5} dezimal onWechsel={setGewicht} />
      <ZahlFeld label="Wiederholungen" wert={wdh} min={1} max={100} schritt={1} onWechsel={setWdh} />
    </div>
  )

  return (
    <div className="lauf">
      <div className="lauf__kopf">
        {index > 0 ? <ZurueckKnopf label="Vorherige Übung" onClick={() => setIndex((i) => i - 1)} /> : <span className="lauf__platz" />}
        <div className="lauf__mitte">
          <span className="label">{start.name ?? 'Classic'}</span>
          <Laufzeit seit={session.current.start} />
        </div>
        <button type="button" className="pille-knopf" onClick={() => (frageBeenden ? void abschliessen() : setFrageBeenden(true))}>
          {frageBeenden ? 'Wirklich?' : 'Beenden'}
        </button>
      </div>
      <div className="lauf__fortschritt" aria-hidden>
        {uebungIds.map((x, i) => (
          <span key={x + i} className="lauf__segment">
            <span style={{ transform: `scaleX(${fortschritt(i)})` }} />
          </span>
        ))}
      </div>
      <div>
        <p className="label">
          Übung {index + 1} von {uebungIds.length}
        </p>
        <h1 className="title title--gross">{u?.name ?? id}</h1>
        {vergleich && <p className="label">Letztes Mal: {satzText(vergleich.gewichtKg, vergleich.wiederholungen, kg)}</p>}
      </div>

      <SatzGruppe
        geplant={geplant[index]}
        erledigt={fertigHier}
        vorschau={{ gewichtKg: gewicht, wiederholungen: wdh }}
        koerpergewicht={kg}
        bearbeite={bearbeite}
        speichert={speichert}
        onSpeichern={() => void satzSpeichern()}
        onAendern={(i) => void aendernStarten(i)}
        onPlus={plusSatz}
        felder={felder}
      />

      <div className="lauf__knoepfe">
        {pauseBis && <PausenPille key={pauseBis} ende={pauseBis} dauerSek={SATZPAUSE} onEnde={pauseEnde} />}
        {bearbeite !== null ? (
          <>
            <Button variante="text" onClick={aendernAbbrechen}>
              Abbrechen
            </Button>
            <Button disabled={speichert} onClick={() => void aenderungSpeichern()}>
              Änderung speichern
            </Button>
          </>
        ) : alleErledigt ? (
          <Button onClick={weiter}>{letzteUebung ? 'Training abschliessen' : 'Nächste Übung'}</Button>
        ) : (
          <>
            <Button variante="text" onClick={weiter}>
              {letzteUebung ? 'Training abschliessen' : 'Nächste Übung'}
            </Button>
            <Button disabled={speichert} onClick={() => void satzSpeichern()}>
              Satz {satzNr} abschliessen
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

/** Laufzeit seit Trainingsbeginn, aus dem Zeitstempel berechnet. */
function Laufzeit({ seit }: { seit: number }) {
  const [jetzt, setJetzt] = useState(Date.now)
  useEffect(() => {
    const t = setInterval(() => setJetzt(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return <span className="lauf__zeit">{mmss((jetzt - seit) / 1000)}</span>
}
