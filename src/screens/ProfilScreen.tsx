import { Kennzahl } from '../components/Kennzahl'
import { SegmentTabs } from '../components/SegmentTabs'
import { setzeDarstellung } from '../data/profil'
import { ladeUebersicht, type LetztesTraining } from '../data/statistik'
import type { Art, Darstellung, Profil } from '../data/types'
import { useLive } from '../data/useLive'

const DARSTELLUNGEN: { wert: Darstellung; label: string }[] = [
  { wert: 'hell', label: 'Hell' },
  { wert: 'navy', label: 'Navy' },
]

const ART_NAME: Record<Art, string> = { classic: 'Classic', interval: 'Interval', mobility: 'Mobility' }

const kg = (w: number) => Math.round(w).toLocaleString('de-CH')

function datum(ms: number): string {
  const d = new Date(ms)
  const heute = new Date()
  const gestern = new Date(heute)
  gestern.setDate(heute.getDate() - 1)
  const gleich = (a: Date, b: Date) => a.toDateString() === b.toDateString()
  if (gleich(d, heute)) return 'Heute'
  if (gleich(d, gestern)) return 'Gestern'
  return d.toLocaleDateString('de-CH', { weekday: 'short', day: 'numeric', month: 'long', year: d.getFullYear() === heute.getFullYear() ? undefined : 'numeric' })
}

function details({ session, saetze, bewegtKg }: LetztesTraining): string {
  const teile: string[] = []
  if (session.ende) teile.push(`${Math.max(1, Math.round((session.ende - session.start) / 60000))} Min.`)
  if (session.art === 'classic') {
    teile.push(`${saetze} ${saetze === 1 ? 'Satz' : 'Sätze'}`, `${kg(bewegtKg)} kg bewegt`)
  } else if (session.uebungIds.length > 0) {
    teile.push(`${session.uebungIds.length} ${session.uebungIds.length === 1 ? 'Übung' : 'Übungen'}`)
  } else if (session.timer) {
    teile.push(`Timer, ${session.timer.runden} ${session.timer.runden === 1 ? 'Runde' : 'Runden'}`)
  }
  return teile.join(', ')
}

export function ProfilScreen({ profil }: { profil: Profil }) {
  const ue = useLive(ladeUebersicht)
  return (
    <section className="screen">
      <p className="label">Profil</p>
      <h1 className="title">{profil.name}</h1>

      <h2 className="label screen__abstand">Letztes Training</h2>
      {ue?.letztes ? (
        <div className="letztes">
          <p className="letztes__titel">
            {ART_NAME[ue.letztes.session.art]}, {datum(ue.letztes.session.start)}
          </p>
          <p className="letztes__info">{details(ue.letztes)}</p>
        </div>
      ) : (
        <p className="leer leer--klein">{ue ? 'Noch kein Training.' : ''}</p>
      )}

      <div className="kennzahlen screen__abstand">
        <Kennzahl label="Trainings" wert={ue ? String(ue.trainings) : '–'} />
        <Kennzahl label="Bewegt" wert={ue ? kg(ue.bewegtKg) : '–'} einheit="kg" />
      </div>

      <h2 className="label screen__abstand">Darstellung</h2>
      <SegmentTabs label="Darstellung" optionen={DARSTELLUNGEN} wert={profil.darstellung} onWechsel={(d) => void setzeDarstellung(d)} />
      <p className="leer leer--klein">Kalender und Backup folgen in 5b und 5c.</p>
    </section>
  )
}
