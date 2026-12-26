import { GrosserTitel } from '../components/GrosserTitel'
import { useMemo, useState } from 'react'
import { AuswahlZeile } from '../components/AuswahlZeile'
import { Button } from '../components/Button'
import { FilterKnoepfe } from '../components/FilterKnoepfe'
import { Hinweis } from '../components/Hinweis'
import { TextField } from '../components/TextField'
import { alsUebung, katalogFuer, MUSKELGRUPPEN, nachGruppe, passtZuFilter, ZUSATZFILTER } from '../data/catalog'
import { db } from '../data/db'
import { useLive } from '../data/useLive'
import { EigeneUebungForm } from './EigeneUebungForm'
import type { Art } from '../data/types'
import type { Uebung } from '../data/catalog'
import { UebungDetail } from './UebungDetail'

type Props = {
  art: Art
  start?: string[] // bereits gewählte Übungen (z. B. nach Zurück aus der Übersicht)
  onZurueck: () => void
  onWeiter: (uebungIds: string[]) => void
  aktion?: string // Beschriftung der Hauptaktion, Standard „Workout starten“
}

/** Kleinbuchstaben, Umlaute vereinfacht: „Rücken“ findet man auch mit „rucken“. */
const normal = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** Schritt 1: Übungen wählen. Die Reihenfolge des Antippens ist die Reihenfolge im Workout. */
export function UebungsAuswahl({ art, start = [], onZurueck, onWeiter, aktion = 'Workout starten' }: Props) {
  const liste = useMemo(() => katalogFuer(art), [art])
  const eigeneRoh = useLive(() => db.eigeneUebungen.orderBy('id').toArray(), [])
  const [filter, setFilter] = useState('Alle')
  const [suche, setSuche] = useState('')
  const gruppen = useMemo(() => {
    const q = normal(suche.trim())
    const passt = (u: Uebung) => passtZuFilter(u, filter) && (!q || normal(`${u.name} ${u.geraet ?? ''} ${u.gruppe}`).includes(q))
    const eigene = (eigeneRoh ?? []).filter((e) => !e.geloescht).sort((a, b) => a.erstellt - b.erstellt).map(alsUebung).filter(passt)
    const rest = nachGruppe(liste.filter(passt))
    return eigene.length > 0 ? ([['Eigene Übungen', eigene], ...rest] as [string, Uebung[]][]) : rest
  }, [liste, eigeneRoh, filter, suche])
  const [neu, setNeu] = useState(false)
  const [gewaehlt, setGewaehlt] = useState<string[]>(start)
  const [detail, setDetail] = useState<string | null>(null)
  const platzhalter = liste.some((u) => u.platzhalter)

  const umschalten = (id: string) =>
    setGewaehlt((alt) => (alt.includes(id) ? alt.filter((x) => x !== id) : [...alt, id]))

  return (
    <div className="vollbild">
      <section className="screen">
        <GrosserTitel titel="Übungen wählen" onZurueck={onZurueck} />
        {platzhalter && <Hinweis>Platzhalter-Übungen. Die echte Liste folgt.</Hinweis>}
        <TextField label="Suchen" type="search" value={suche} autoComplete="off" enterKeyHint="search" onChange={(e) => setSuche(e.target.value)} />
        <FilterKnoepfe label="Filter" optionen={['Alle', ...MUSKELGRUPPEN, ...ZUSATZFILTER]} wert={filter} onWechsel={setFilter} />
        <Button variante="sekundaer" onClick={() => setNeu(true)}>
          + Eigene Übung erfassen
        </Button>
        {gruppen.length === 0 && <p className="leer leer--klein">Keine Übung gefunden.</p>}
        {gruppen.map(([gruppe, uebungen]) => (
          <div key={gruppe} className="gruppe">
            {(filter === 'Alle' || gruppe === 'Eigene Übungen') && <h2 className="label gruppe__titel">{gruppe}</h2>}
            {uebungen.map((u) => {
              const i = gewaehlt.indexOf(u.id)
              return <AuswahlZeile key={u.id} id={u.id} name={u.name} nummer={i < 0 ? null : i + 1} onTippen={() => umschalten(u.id)} onInfo={() => setDetail(u.id)} />
            })}
          </div>
        ))}
      </section>
      <div className="fuss">
        <Button disabled={gewaehlt.length === 0} onClick={() => onWeiter(gewaehlt)}>
          {gewaehlt.length === 0 ? aktion : `${aktion} (${gewaehlt.length})`}
        </Button>
      </div>
      {detail && <UebungDetail id={detail} onZurueck={() => setDetail(null)} />}
      {neu && (
        <EigeneUebungForm
          onZurueck={() => setNeu(false)}
          onGespeichert={(id) => (setNeu(false), setGewaehlt((alt) => [...alt, id]))}
        />
      )}
    </div>
  )
}
