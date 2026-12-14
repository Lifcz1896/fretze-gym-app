import { GrosserTitel } from '../components/GrosserTitel'
import { useEffect, useRef, useState } from 'react'
import { Plus } from '@phosphor-icons/react/dist/csr/Plus'
import { UebungsAuswahl } from './UebungsAuswahl'
import { Button } from '../components/Button'
import { Hinweis } from '../components/Hinweis'
import { SortierListe } from '../components/SortierListe'
import { TextField } from '../components/TextField'
import { Zahlenwaehler } from '../components/Zahlenwaehler'
import { uebung } from '../data/catalog'
import { neueId } from '../data/db'
import { STANDARD_SETS, type Art, type TimerEinstellung, type Workout } from '../data/types'
import { loescheWorkout, speichereWorkout } from '../data/workouts'
import { UebungDetail } from './UebungDetail'
import { gesamtMs, planen } from '../timer/engine'
import { mmss } from '../timer/format'

export const STANDARD_TIMER: Record<Exclude<Art, 'classic'>, TimerEinstellung> = {
  interval: { belastung: 40, pause: 20, runden: 3, rundenpause: 60 },
  mobility: { belastung: 45, pause: 15, runden: 2, rundenpause: 30 },
}

export type Start = { uebungIds: string[]; timer?: TimerEinstellung; sets: number[]; workoutId?: string; name?: string }

type Props = {
  art: Art
  uebungIds: string[]
  favorit?: Workout
  vorlage?: { name: string; ziel: string; timer: TimerEinstellung } // fertiges Programm
  onZurueck: () => void
  onStart: (daten: Start) => void
}

/** Schritt 2: Reihenfolge per Ziehen, Timer (Interval/Mobility) oder Sets (Classic), Favorit, Starten. */
export function WorkoutUebersicht({ art, uebungIds, favorit, vorlage, onZurueck, onStart }: Props) {
  const [ids, setIds] = useState(uebungIds)
  const classic = art === 'classic'
  const [timer, setTimer] = useState<TimerEinstellung>(favorit?.timer ?? vorlage?.timer ?? STANDARD_TIMER[classic ? 'interval' : art])
  // Sets pro Übung (nur Classic), gemerkt nach Übungs-Id, damit Ziehen sie mitnimmt
  const [sets, setSets] = useState<Record<string, number>>(() =>
    Object.fromEntries(uebungIds.map((id) => [id, favorit?.uebungen.find((u) => u.uebungId === id)?.sets || STANDARD_SETS])),
  )
  const [name, setName] = useState(vorlage?.name ?? '')
  const [gespeichert, setGespeichert] = useState<Workout | undefined>(favorit)
  const [frageLoeschen, setFrageLoeschen] = useState(false)
  const [detail, setDetail] = useState<string | null>(null)
  const [hinzufuegen, setHinzufuegen] = useState(false)
  const satz = (id: string) => sets[id] ?? STANDARD_SETS

  const set = (k: keyof TimerEinstellung) => (w: number) => setTimer((t) => ({ ...t, [k]: w }))
  const dauer = gesamtMs(planen({ ...timer, uebungen: ids.length, countdown: 0 })) / 1000
  const eintraege = ids.map((id) => ({ id, name: uebung(id)?.name ?? id }))

  const alsWorkout = (basis: Workout): Workout => ({
    ...basis,
    uebungen: ids.map((uebungId) => ({ uebungId, sets: classic ? satz(uebungId) : 0 })),
    timer: classic ? undefined : timer,
  })

  async function favoritSpeichern() {
    const w = alsWorkout({ id: neueId(), name: name.trim(), art, favorit: true, uebungen: [], erstelltAm: Date.now() })
    await speichereWorkout(w)
    setGespeichert(w)
  }

  // Ein geöffneter Favorit speichert jede Änderung sofort (Reihenfolge, Übungen, Sets, Zeiten)
  const ersterLauf = useRef(true)
  useEffect(() => {
    if (ersterLauf.current) return void (ersterLauf.current = false)
    if (gespeichert) void speichereWorkout(alsWorkout(gespeichert))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids, sets, timer])

  async function starten() {
    // Ein geöffneter Favorit übernimmt geänderte Reihenfolge und Zeiten
    if (gespeichert) await speichereWorkout(alsWorkout(gespeichert))
    onStart({ uebungIds: ids, timer: classic ? undefined : timer, sets: ids.map(satz), workoutId: gespeichert?.id, name: gespeichert?.name ?? vorlage?.name })
  }

  async function loeschen() {
    if (!frageLoeschen) return setFrageLoeschen(true)
    if (gespeichert) await loescheWorkout(gespeichert.id)
    onZurueck()
  }

  return (
    <div className="vollbild">
      <section className="screen">
        <GrosserTitel titel={gespeichert?.name ?? vorlage?.name ?? 'Übersicht'} onZurueck={onZurueck} />
        {vorlage && !gespeichert && <p className="letztes__info">{vorlage.ziel}</p>}

        <h2 className="label">Reihenfolge</h2>
        <SortierListe
          eintraege={eintraege}
          onNeueReihenfolge={setIds}
          onInfo={setDetail}
          onEntfernen={(id) => setIds((alt) => (alt.length > 1 ? alt.filter((x) => x !== id) : alt))}
        />
        <button type="button" className="sort__plus" onClick={() => setHinzufuegen(true)}>
          <span className="sort__plus-icon" aria-hidden>
            <Plus size={18} weight="bold" />
          </span>
          Übung hinzufügen
        </button>

        {classic ? (
          <>
            <h2 className="label screen__abstand">Sets</h2>
            <div className="liste">
              {eintraege.map((e) => (
                <Zahlenwaehler
                  key={e.id}
                  label={e.name}
                  wert={satz(e.id)}
                  min={1}
                  max={10}
                  schritt={1}
                  onWechsel={(w) => setSets((s) => ({ ...s, [e.id]: w }))}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="label screen__abstand">Timer</h2>
            <div className="liste">
              <Zahlenwaehler label="Belastung" wert={timer.belastung} min={5} max={600} schritt={5} format={mmss} onWechsel={set('belastung')} />
              <Zahlenwaehler label="Pause" wert={timer.pause} min={0} max={300} schritt={5} format={mmss} onWechsel={set('pause')} />
              <Zahlenwaehler label="Runden" wert={timer.runden} min={1} max={20} schritt={1} onWechsel={set('runden')} />
              <Zahlenwaehler label="Rundenpause" wert={timer.rundenpause} min={0} max={600} schritt={5} format={mmss} onWechsel={set('rundenpause')} />
            </div>
            <p className="label">Dauer {mmss(dauer)}</p>
          </>
        )}

        {gespeichert ? (
          <Button variante="text" className="links" onClick={loeschen}>
            {frageLoeschen ? 'Wirklich löschen?' : 'Favorit löschen'}
          </Button>
        ) : (
          <div className="favorit screen__abstand">
            <TextField label="Als Favorit speichern" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
            <Button variante="sekundaer" disabled={!name.trim()} onClick={() => void favoritSpeichern()}>
              Speichern
            </Button>
          </div>
        )}
        {!classic && <Hinweis>Bildschirm nicht sperren, sonst keine Töne.</Hinweis>}
      </section>
      <div className="fuss">
        <Button onClick={() => void starten()}>Starten</Button>
      </div>
      {hinzufuegen && (
        <UebungsAuswahl
          art={art}
          start={ids}
          aktion="Übernehmen"
          onZurueck={() => setHinzufuegen(false)}
          onWeiter={(neu) => {
            setIds(neu)
            setHinzufuegen(false)
          }}
        />
      )}
      {detail && <UebungDetail id={detail} onZurueck={() => setDetail(null)} />}
    </div>
  )
}
