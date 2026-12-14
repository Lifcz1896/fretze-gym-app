import { GrosserTitel } from '../components/GrosserTitel'
import { useRef, useState } from 'react'
import { Hinweis } from '../components/Hinweis'
import { backupFaellig, BACKUP_TAGE, exportieren, importieren, letztesBackup } from '../data/backup'
import { Kennzahl } from '../components/Kennzahl'
import { BalkenDiagramm } from '../components/diagramm/BalkenDiagramm'
import { FlaechenDiagramm } from '../components/diagramm/FlaechenDiagramm'
import { Button } from '../components/Button'
import { MonatsKalender } from '../components/MonatsKalender'
import { ZahlFeld } from '../components/ZahlFeld'
import { ladeGewicht, trageGewichtEin } from '../data/gewicht'
import { satzText } from '../components/SatzListe'
import { uebung } from '../data/catalog'
import { trainingsAmTag, trainingsTage, type TagesTraining } from '../data/kalender'
import { SegmentTabs } from '../components/SegmentTabs'
import { setzeDarstellung } from '../data/profil'
import { kalenderwoche, kraftverlauf, ladeUebersicht, ladeWochen, trainierteUebungen } from '../data/statistik'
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
      <GrosserTitel titel={profil.name} oberzeile="Profil" />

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

      <Statistiken />

      <Gewicht />

      <h2 className="label screen__abstand">Kalender</h2>
      <Kalender />

      <h2 className="label screen__abstand">Darstellung</h2>
      <SegmentTabs label="Darstellung" optionen={DARSTELLUNGEN} wert={profil.darstellung} onWechsel={(d) => void setzeDarstellung(d)} />
      <Backup profilErstellt={profil.erstelltAm} />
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

const kurzDatum = (ms: number) => new Date(ms).toLocaleDateString('de-CH', { day: 'numeric', month: 'numeric' })

/** Trainings pro Woche, Serie und Kraftverlauf pro Übung. */
function Statistiken() {
  const wochen = useLive(() => ladeWochen(8))
  const uebungen = useLive(trainierteUebungen) ?? []
  const [wahl, setWahl] = useState<string | null>(null)
  const id = wahl ?? uebungen[0] ?? null
  const verlauf = useLive(() => (id ? kraftverlauf(id) : Promise.resolve([])), [id]) ?? []
  const kg = uebung(id ?? '')?.koerpergewicht

  return (
    <>
      <h2 className="label screen__abstand">Trainings pro Woche</h2>
      {wochen && (
        <>
          <p className="letztes__info">
            {wochen.serie === 0 ? 'Noch keine Serie.' : `Serie: ${wochen.serie} ${wochen.serie === 1 ? 'Woche' : 'Wochen'} in Folge`}
          </p>
          <BalkenDiagramm
            label="Trainings pro Woche, letzte 8 Wochen"
            einheit={(n) => `${n} ${n === 1 ? 'Training' : 'Trainings'}`}
            balken={wochen.wochen.map((w) => ({
              wert: w.trainings,
              kurz: String(kalenderwoche(w.start)),
              lang: `KW ${kalenderwoche(w.start)}, ab ${kurzDatum(w.start)}`,
            }))}
          />
        </>
      )}

      <h2 className="label screen__abstand">Kraftverlauf</h2>
      {uebungen.length === 0 ? (
        <p className="leer leer--klein">Erscheint nach dem ersten Classic-Training.</p>
      ) : (
        <>
          <div className="field">
            <label className="field__label" htmlFor="kraft-uebung">
              Übung
            </label>
            <select id="kraft-uebung" className="field__input" value={id ?? ''} onChange={(e) => setWahl(e.target.value)}>
              {uebungen.map((u) => (
                <option key={u} value={u}>
                  {uebung(u)?.name ?? u}
                </option>
              ))}
            </select>
          </div>
          {verlauf.length > 0 && (
            <FlaechenDiagramm
              label="Bestes Gewicht pro Training"
              xText={kurzDatum}
              punkte={verlauf.map((v) => ({ x: v.zeit, y: v.kg, text: satzText(v.kg, v.wdh, kg) }))}
            />
          )}
        </>
      )}
    </>
  )
}

/** Weight-Tracker: Gewicht für heute eintragen, Verlauf als Fläche. */
function Gewicht() {
  const eintraege = useLive(ladeGewicht)
  const [kgWert, setKgWert] = useState<number | null>(null)
  const [gespeichert, setGespeichert] = useState(false)
  const letzter = eintraege?.at(-1)
  const wert = kgWert ?? letzter?.kg ?? 75
  const tagMs = (datum: string) => new Date(datum + 'T12:00').getTime()
  const veraenderung = eintraege && eintraege.length > 1 ? Math.round((eintraege.at(-1)!.kg - eintraege[0].kg) * 10) / 10 : null

  return (
    <>
      <h2 className="label screen__abstand">Körpergewicht</h2>
      <div className="liste">
        <ZahlFeld
          label="Heute, kg"
          wert={wert}
          min={30}
          max={250}
          schritt={0.1}
          dezimal
          onWechsel={(w) => {
            setKgWert(w)
            setGespeichert(false)
          }}
        />
      </div>
      <Button
        variante="sekundaer"
        onClick={() => void trageGewichtEin(Math.round(wert * 10) / 10).then(() => setGespeichert(true))}
      >
        {gespeichert ? 'Eingetragen' : 'Eintragen'}
      </Button>
      {veraenderung !== null && (
        <p className="letztes__info">
          Seit {kurzDatum(tagMs(eintraege![0].datum))}: {veraenderung > 0 ? '+' : ''}
          {veraenderung} kg
        </p>
      )}
      {eintraege && eintraege.length > 0 && (
        <FlaechenDiagramm
          label="Körpergewicht"
          xText={kurzDatum}
          punkte={eintraege.map((e) => ({ x: tagMs(e.datum), y: e.kg, text: `${e.kg} kg` }))}
        />
      )}
    </>
  )
}

/** Backup: alles als JSON exportieren, fehlende Einträge aus einer Datei ergänzen. */
function Backup({ profilErstellt }: { profilErstellt: number }) {
  const [zuletzt, setZuletzt] = useState(letztesBackup)
  const [meldung, setMeldung] = useState<string | null>(null)
  const datei = useRef<HTMLInputElement>(null)
  const faellig = backupFaellig(profilErstellt) && !(zuletzt && Date.now() - zuletzt < BACKUP_TAGE * 86400000)

  async function export_() {
    setMeldung(null)
    if (await exportieren()) setZuletzt(letztesBackup())
  }

  async function import_(f: File | undefined) {
    if (!f) return
    try {
      const e = await importieren(f)
      const teile = [
        `${e.trainings} ${e.trainings === 1 ? 'Training' : 'Trainings'}`,
        `${e.saetze} ${e.saetze === 1 ? 'Satz' : 'Sätze'}`,
        `${e.favoriten} ${e.favoriten === 1 ? 'Favorit' : 'Favoriten'}`,
        `${e.gewicht} Gewichts-${e.gewicht === 1 ? 'Eintrag' : 'Einträge'}`,
      ]
      setMeldung(`Ergänzt: ${teile.join(', ')}.`)
    } catch (err) {
      setMeldung(err instanceof Error ? err.message : 'Import fehlgeschlagen.')
    } finally {
      if (datei.current) datei.current.value = ''
    }
  }

  return (
    <>
      <h2 className="label screen__abstand">Backup</h2>
      <p className="letztes__info">
        {zuletzt ? `Letztes Backup: ${new Date(zuletzt).toLocaleDateString('de-CH')}` : 'Noch kein Backup auf diesem Gerät.'}
      </p>
      {faellig && <Hinweis>Dein letztes Backup ist älter als {BACKUP_TAGE} Tage. Exportiere deine Daten.</Hinweis>}
      <Button variante="sekundaer" onClick={() => void export_()}>
        Exportieren
      </Button>
      <Button variante="sekundaer" onClick={() => datei.current?.click()}>
        Importieren
      </Button>
      <input ref={datei} type="file" accept="application/json,.json" hidden onChange={(e) => void import_(e.target.files?.[0])} />
      {meldung && (
        <p className="letztes__info" role="status">
          {meldung}
        </p>
      )}
    </>
  )
}
