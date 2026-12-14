import { GrosserTitel } from '../components/GrosserTitel'
import { useCallback, useState } from 'react'
import { Button } from '../components/Button'
import { SegmentTabs } from '../components/SegmentTabs'
import { Zeile } from '../components/Zeile'
import { PROGRAMME, uebung, type Programm } from '../data/catalog'
import { speichereSession } from '../data/sessions'
import type { Art, TimerEinstellung, Workout } from '../data/types'
import { useLive } from '../data/useLive'
import { ladeFavoriten } from '../data/workouts'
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

type Lauf = { uebungIds: string[]; timer: TimerEinstellung; workoutId?: string }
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
  const favoriten = useLive(() => ladeFavoriten(art), [art]) ?? []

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
          setAnsicht({ typ: 'lauf', lauf: { uebungIds: d.uebungIds, timer: d.timer!, workoutId: d.workoutId } })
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
              dauerSek={ansicht.dauerSek}
              runden={ansicht.lauf.timer.runden}
              uebungen={ansicht.lauf.uebungIds.length}
              onFertig={() => setAnsicht({ typ: 'start' })}
            />
          </div>
        )
    }
  }

  return (
    <section className="screen screen--fuellen">
      <GrosserTitel titel="Training" />
      <SegmentTabs label="Trainingsart" optionen={ARTEN} wert={art} onWechsel={setArt} />
      {art === 'mobility' && (
        <>
          <h2 className="label screen__abstand">Programme</h2>
          <div className="liste">
            {PROGRAMME.map((pr) => (
              <Zeile
                key={pr.id}
                titel={pr.name}
                info={`${pr.uebungIds.length} Übungen, ${Math.round(gesamtMs(planen({ ...pr.timer, uebungen: pr.uebungIds.length, countdown: 0 })) / 60000)} Min.`}
                onTippen={() => setAnsicht({ typ: 'uebersicht', uebungIds: pr.uebungIds, vorlage: pr })}
              />
            ))}
          </div>
        </>
      )}
      <h2 className="label screen__abstand">Favoriten</h2>
      {favoriten.length === 0 ? (
        <p className="leer leer--klein">Noch keine Favoriten.</p>
      ) : (
        <div className="liste">
          {favoriten.map((w) => (
            <Zeile
              key={w.id}
              titel={w.name}
              info={`${w.uebungen.length} Übungen`}
              onTippen={() => setAnsicht({ typ: 'uebersicht', uebungIds: w.uebungen.map((u) => u.uebungId), favorit: w })}
            />
          ))}
        </div>
      )}
      <Button className="screen__aktion" onClick={() => setAnsicht({ typ: 'auswahl' })}>
        Neues Workout
      </Button>
    </section>
  )
}
