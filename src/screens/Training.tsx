import { useState } from 'react'
import { Button } from '../components/Button'
import { SegmentTabs } from '../components/SegmentTabs'
import { Zeile } from '../components/Zeile'
import { useLive } from '../data/useLive'
import { ladeFavoriten } from '../data/workouts'
import type { Art } from '../data/types'
import { UebungsAuswahl } from './UebungsAuswahl'

const ARTEN: { wert: Art; label: string }[] = [
  { wert: 'classic', label: 'Classic' },
  { wert: 'interval', label: 'Interval' },
  { wert: 'mobility', label: 'Mobility' },
]

export function Training() {
  const [art, setArt] = useState<Art>('classic')
  const [auswahl, setAuswahl] = useState(false)
  const favoriten = useLive(() => ladeFavoriten(art), [art]) ?? []

  if (auswahl && art !== 'classic') {
    return (
      <UebungsAuswahl
        art={art}
        onZurueck={() => setAuswahl(false)}
        onWeiter={() => {
          /* Übersicht mit Reihenfolge und Timer folgt in Schritt 3b */
        }}
      />
    )
  }

  return (
    <section className="screen screen--fuellen">
      <h1 className="title">Training</h1>
      <SegmentTabs label="Trainingsart" optionen={ARTEN} wert={art} onWechsel={setArt} />
      {art === 'classic' ? (
        <p className="leer">Workout Classic kommt in Phase 4.</p>
      ) : (
        <>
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
                  onTippen={() => {
                    /* Favorit öffnen folgt in Schritt 3b */
                  }}
                />
              ))}
            </div>
          )}
          <Button className="screen__aktion" onClick={() => setAuswahl(true)}>
            Neues Workout
          </Button>
        </>
      )}
    </section>
  )
}
