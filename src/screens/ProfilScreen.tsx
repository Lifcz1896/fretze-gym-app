import { useState } from 'react'
import { Kennzahl } from '../components/Kennzahl'
import { MonatsKalender } from '../components/MonatsKalender'
import { satzText } from '../components/SatzListe'
import { uebung } from '../data/catalog'
import { trainingsAmTag, trainingsTage, type TagesTraining } from '../data/kalender'
import { SegmentTabs } from '../components/SegmentTabs'
import { setzeDarstellung } from '../data/profil'
import { ladeUebersicht } from '../data/statistik'
import type { Art, Darstellung, Profil, Satz, Session } from '../data/types'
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

function details(session: Session, saetze: number, bewegtKg: number): string {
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
          <p className="letztes__info">{details(ue.letztes.session, ue.letztes.saetze, ue.letztes.bewegtKg)}</p>
        </div>
      ) : (
        <p className="leer leer--klein">{ue ? 'Noch kein Training.' : ''}</p>
      )}

      <div className="kennzahlen screen__abstand">
        <Kennzahl label="Trainings" wert={ue ? String(ue.trainings) : '–'} />
        <Kennzahl label="Bewegt" wert={ue ? kg(ue.bewegtKg) : '–'} einheit="kg" />
      </div>

      <h2 className="label screen__abstand">Kalender</h2>
      <Kalender />

      <h2 className="label screen__abstand">Darstellung</h2>
      <SegmentTabs label="Darstellung" optionen={DARSTELLUNGEN} wert={profil.darstellung} onWechsel={(d) => void setzeDarstellung(d)} />
      <p className="leer leer--klein">Statistiken, Körpergewicht und Backup folgen.</p>
    </section>
  )
}

const uhrzeit = (ms: number) => new Date(ms).toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' })

/** Kalender mit Tagesansicht: Tipp auf einen Tag zeigt seine Trainings. */
function Kalender() {
  const jetzt = new Date()
  const [monat, setMonat] = useState({ jahr: jetzt.getFullYear(), monat: jetzt.getMonth() })
  const [tag, setTag] = useState<string | null>(null)
  const tage = useLive(() => trainingsTage(monat.jahr, monat.monat), [monat.jahr, monat.monat])
  const trainings = useLive(() => (tag ? trainingsAmTag(tag) : Promise.resolve([])), [tag])

  return (
    <>
      <MonatsKalender
        jahr={monat.jahr}
        monat={monat.monat}
        markiert={tage ?? new Set()}
        gewaehlt={tag}
        onMonat={(jahr, m) => setMonat({ jahr, monat: m })}
        onTag={(k) => setTag((alt) => (alt === k ? null : k))}
      />
      {tag && (
        <div className="tag">
          <p className="label">{datum(new Date(tag + 'T12:00').getTime())}</p>
          {trainings && trainings.length === 0 && <p className="leer leer--klein">Kein Training an diesem Tag.</p>}
          {trainings?.map((t) => <TagEintrag key={t.session.id} {...t} />)}
        </div>
      )}
    </>
  )
}

function TagEintrag({ session, saetze }: TagesTraining) {
  const kg = session.art === 'classic'
  const proUebung = new Map<string, Satz[]>()
  for (const s of saetze) proUebung.set(s.uebungId, [...(proUebung.get(s.uebungId) ?? []), s])
  return (
    <div className="tag__training">
      <p className="letztes__titel">
        {ART_NAME[session.art]}, {uhrzeit(session.start)}
      </p>
      <p className="letztes__info">{details(session, saetze.length, saetze.reduce((a, x) => a + x.gewichtKg * x.wiederholungen, 0))}</p>
      {kg
        ? [...proUebung].map(([id, liste]) => (
            <p key={id} className="tag__uebung">
              <b>{uebung(id)?.name ?? id}:</b> {liste.sort((a, b) => a.nummer - b.nummer).map((x) => satzText(x.gewichtKg, x.wiederholungen, uebung(id)?.koerpergewicht)).join(', ')}
            </p>
          ))
        : session.uebungIds.length > 0 && <p className="tag__uebung">{session.uebungIds.map((id) => uebung(id)?.name ?? id).join(', ')}</p>}
    </div>
  )
}
