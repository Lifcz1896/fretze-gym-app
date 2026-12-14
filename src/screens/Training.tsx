import { GrosserTitel } from '../components/GrosserTitel'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { SegmentTabs } from '../components/SegmentTabs'
import { Zeile } from '../components/Zeile'
import { PROGRAMME, uebung, type Programm } from '../data/catalog'
import { speichereSession } from '../data/sessions'
import type { Art, TimerEinstellung, Workout } from '../data/types'
import { useLive } from '../data/useLive'
import { ladeFavoriten } from '../data/workouts'
import { ladeWoche, zuletztProWorkout, zuletztText } from '../data/statistik'
import { Wochenleiste } from '../components/Wochenleiste'
import { NaechstesTraining } from '../components/NaechstesTraining'
import { gesamtMs, planen } from '../timer/engine'
import { audioEntsperren } from '../timer/sounds'
import { ClassicEnde } from './ClassicEnde'
import { ClassicLauf, type ClassicErgebnis } from './ClassicLauf'
import { TimerEnde } from './TimerEnde'
import { TimerLauf } from './TimerLauf'
import { UebungsAuswahl } from './UebungsAuswahl'
import { WorkoutUebersicht, type Start } from './WorkoutUebersicht'

const ARTEN: { wert: Art; label: string }[] = [
  { wert: 'classic', label: 'Classic' },
  { wert: 'interval', label: 'Interval' },
  { wert: 'mobility', label: 'Mobility' },
]

type Lauf = { uebungIds: string[]; timer: TimerEinstellung; workoutId?: string; name?: string }
type Ansicht =
  | { typ: 'start' }
  | { typ: 'auswahl'; uebungIds?: string[] }
  | { typ: 'uebersicht'; uebungIds: string[]; favorit?: Workout; vorlage?: Programm }
  | { typ: 'lauf'; lauf: Lauf }
  | { typ: 'ende'; lauf: Lauf; dauerSek: number }
  | { typ: 'classic'; start: Start }
  | { typ: 'classicEnde'; ergebnis: ClassicErgebnis }

export function Training() {
  const [art, setArt] = useState<Art>('classic')
  const [ansicht, setAnsicht] = useState<Ansicht>({ typ: 'start' })
  const favoriten = useLive(() => Promise.all(ARTEN.map((a) => ladeFavoriten(a.wert))))
  const zuletzt = useLive(zuletztProWorkout)
  const woche = useLive(ladeWoche)
  const pagerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // Zurück auf der Startansicht: Seite der gewählten Art zeigen
  useLayoutEffect(() => {
    const p = pagerRef.current
    if (!p) return
    const i = ARTEN.findIndex((a) => a.wert === art)
    p.scrollLeft = i * p.clientWidth
    sectionRef.current?.style.setProperty('--seg-pos', String(i))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ansicht.typ])

  // Wischen: Markierung folgt direkt (ohne Neuzeichnen), die Art wechselt ab halber Strecke
  const beimWischen = () => {
    const p = pagerRef.current
    if (!p || !p.clientWidth) return
    const pos = Math.max(0, Math.min(ARTEN.length - 1, p.scrollLeft / p.clientWidth))
    sectionRef.current?.style.setProperty('--seg-pos', pos.toFixed(3))
    const neu = ARTEN[Math.round(pos)].wert
    if (neu !== art) setArt(neu)
  }

  const lauf = ansicht.typ === 'lauf' ? ansicht.lauf : null
  const fertig = useCallback(
    ({ start, ende }: { start: number; ende: number }) => {
      if (!lauf) return
      void speichereSession({ art, start, ende, timer: lauf.timer, uebungIds: lauf.uebungIds, workoutId: lauf.workoutId })
      setAnsicht({ typ: 'ende', lauf, dauerSek: (ende - start) / 1000 })
    },
    [art, lauf],
  )
  const abbrechen = useCallback(() => setAnsicht({ typ: 'start' }), [])

  if (ansicht.typ === 'auswahl') {
    return (
      <UebungsAuswahl
        art={art}
        start={ansicht.uebungIds}
        onZurueck={() => setAnsicht({ typ: 'start' })}
        onWeiter={(uebungIds) => setAnsicht({ typ: 'uebersicht', uebungIds })}
      />
    )
  }

  if (ansicht.typ === 'uebersicht') {
    return (
      <WorkoutUebersicht
        art={art}
        uebungIds={ansicht.uebungIds}
        favorit={ansicht.favorit}
        vorlage={ansicht.vorlage}
        onZurueck={() => setAnsicht(ansicht.favorit || ansicht.vorlage ? { typ: 'start' } : { typ: 'auswahl', uebungIds: ansicht.uebungIds })}
        onStart={(d) => {
          if (art === 'classic') return setAnsicht({ typ: 'classic', start: d })
          void audioEntsperren() // direkt im Tippen auf „Starten“ (iOS)
          setAnsicht({ typ: 'lauf', lauf: { uebungIds: d.uebungIds, timer: d.timer!, workoutId: d.workoutId, name: d.name } })
        }}
      />
    )
  }

  if (ansicht.typ === 'classic') {
    return (
      <div className="vollbild">
        <ClassicLauf
          start={ansicht.start}
          onFertig={(ergebnis) => setAnsicht({ typ: 'classicEnde', ergebnis })}
          onAbbruch={abbrechen}
        />
      </div>
    )
  }

  if (ansicht.typ === 'classicEnde') {
    return (
      <div className="vollbild">
        <ClassicEnde {...ansicht.ergebnis} onFertig={() => setAnsicht({ typ: 'start' })} />
      </div>
    )
  }

  if (art !== 'classic') {
    switch (ansicht.typ) {
      case 'lauf':
        return (
          <div className="vollbild">
            <TimerLauf
              konfig={{ ...ansicht.lauf.timer, uebungen: ansicht.lauf.uebungIds.length }}
              namen={ansicht.lauf.uebungIds.map((id) => uebung(id)?.name ?? id)}
              onFertig={fertig}
              onAbbruch={abbrechen}
            />
          </div>
        )
      case 'ende':
        return (
          <div className="vollbild">
            <TimerEnde
              name={ansicht.lauf.name ?? (art === 'mobility' ? 'Mobility' : 'Interval')}
              dauerSek={ansicht.dauerSek}
              runden={ansicht.lauf.timer.runden}
              uebungen={ansicht.lauf.uebungIds.length}
              onFertig={() => setAnsicht({ typ: 'start' })}
            />
          </div>
        )
    }
  }

  const zuStart = (i: number) => {
    const p = pagerRef.current
    if (!p) return
    const sanft = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    p.scrollTo({ left: i * p.clientWidth, behavior: sanft ? 'smooth' : 'auto' })
    setArt(ARTEN[i].wert)
  }

  const naechstes = [...(favoriten?.[0] ?? [])].sort((a, b) => (zuletzt?.get(a.id) ?? 0) - (zuletzt?.get(b.id) ?? 0))[0]
  const info = (w: Workout) => {
    const z = zuletzt?.get(w.id)
    return `${w.uebungen.length} Übungen${z ? `, zuletzt ${zuletztText(z)}` : ''}`
  }
  const oeffne = (w: Workout) => {
    setArt(w.art)
    setAnsicht({ typ: 'uebersicht', uebungIds: w.uebungen.map((u) => u.uebungId), favorit: w })
  }
  const favoritenListe = (liste: Workout[] | undefined) =>
    !liste ? null : liste.length === 0 ? (
      <p className="leer leer--klein">Noch keine Favoriten.</p>
    ) : (
      <div className="gruppe-flaeche">
        {liste.map((w, i) => (
          <Zeile key={w.id} titel={w.name} info={info(w)} index={i} onTippen={() => oeffne(w)} />
        ))}
      </div>
    )

  return (
    <section className="screen screen--fuellen" ref={sectionRef}>
      <GrosserTitel titel="Training" />
      {woche && <Wochenleiste woche={woche} />}
      <SegmentTabs label="Trainingsart" optionen={ARTEN} wert={art} onWechsel={(w) => zuStart(ARTEN.findIndex((a) => a.wert === w))} />
      <div className="pager" ref={pagerRef} onScroll={beimWischen}>
        {ARTEN.map((a, ai) => {
          const aktiv = a.wert === art
          return (
            <div key={a.wert} className="pager__seite" role="tabpanel" aria-label={a.label} aria-hidden={!aktiv || undefined} inert={!aktiv}>
              {a.wert === 'classic' && naechstes && (
                <NaechstesTraining
                  name={naechstes.name}
                  info={info(naechstes)}
                  uebungen={naechstes.uebungen.slice(0, 4).map((u) => uebung(u.uebungId)?.name ?? u.uebungId)}
                  onTippen={() => oeffne(naechstes)}
                />
              )}
              {a.wert === 'mobility' && (
                <div>
                  <h2 className="label gruppe-flaeche__titel">Programme</h2>
                  <div className="kacheln">
                    {PROGRAMME.map((pr) => (
                      <button
                        key={pr.id}
                        type="button"
                        className="kachel"
                        onClick={() => {
                          setArt('mobility')
                          setAnsicht({ typ: 'uebersicht', uebungIds: pr.uebungIds, vorlage: pr })
                        }}
                      >
                        <span className="kachel__titel">{pr.name}</span>
                        <span className="kachel__info">
                          {pr.uebungIds.length} Übungen, {Math.round(gesamtMs(planen({ ...pr.timer, uebungen: pr.uebungIds.length, countdown: 0 })) / 60000)} Min.
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <h2 className="label gruppe-flaeche__titel">Favoriten</h2>
                {favoritenListe(favoriten?.[ai])}
              </div>
            </div>
          )
        })}
      </div>
      <Button className="screen__aktion screen__aktion--schwebend" onClick={() => setAnsicht({ typ: 'auswahl' })}>
        Neues Workout
      </Button>
    </section>
  )
}
