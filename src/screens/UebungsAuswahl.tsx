import { GrosserTitel } from '../components/GrosserTitel'
import { useMemo, useState } from 'react'
import { AuswahlZeile } from '../components/AuswahlZeile'
import { Button } from '../components/Button'
import { FilterKnoepfe } from '../components/FilterKnoepfe'
import { Hinweis } from '../components/Hinweis'
import { TextField } from '../components/TextField'
import { katalog, MUSKELGRUPPEN, nachGruppe } from '../data/catalog'
import type { Art } from '../data/types'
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
  const liste = useMemo(() => katalog(art), [art])
  const [filter, setFilter] = useState('Alle')
  const [suche, setSuche] = useState('')
  const gruppen = useMemo(() => {
    const q = normal(suche.trim())
    return nachGruppe(
      liste.filter(
        (u) => (filter === 'Alle' || u.gruppe === filter) && (!q || normal(`${u.name} ${u.geraet ?? ''} ${u.gruppe}`).includes(q)),
      ),
    )
  }, [liste, filter, suche])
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
        {art === 'classic' && (
          <FilterKnoepfe label="Muskelgruppe" optionen={['Alle', ...MUSKELGRUPPEN]} wert={filter} onWechsel={setFilter} />
        )}
        {gruppen.length === 0 && <p className="leer leer--klein">Keine Übung gefunden.</p>}
        {gruppen.map(([gruppe, uebungen]) => (
          <div key={gruppe} className="gruppe">
            {filter === 'Alle' && <h2 className="label gruppe__titel">{gruppe}</h2>}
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
    </div>
  )
}
