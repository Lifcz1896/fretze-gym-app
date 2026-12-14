import { useMemo, useState } from 'react'
import { AuswahlZeile } from '../components/AuswahlZeile'
import { Button } from '../components/Button'
import { FilterKnoepfe } from '../components/FilterKnoepfe'
import { Hinweis } from '../components/Hinweis'
import { katalog, MUSKELGRUPPEN, nachGruppe } from '../data/catalog'
import type { Art } from '../data/types'
import { UebungDetail } from './UebungDetail'

type Props = {
  art: Art
  start?: string[] // bereits gewählte Übungen (z. B. nach Zurück aus der Übersicht)
  onZurueck: () => void
  onWeiter: (uebungIds: string[]) => void
}

/** Schritt 1: Übungen wählen. Die Reihenfolge des Antippens ist die Reihenfolge im Workout. */
export function UebungsAuswahl({ art, start = [], onZurueck, onWeiter }: Props) {
  const liste = useMemo(() => katalog(art), [art])
  const [filter, setFilter] = useState('Alle')
  const gruppen = useMemo(() => nachGruppe(filter === 'Alle' ? liste : liste.filter((u) => u.gruppe === filter)), [liste, filter])
  const [gewaehlt, setGewaehlt] = useState<string[]>(start)
  const [detail, setDetail] = useState<string | null>(null)
  const platzhalter = liste.some((u) => u.platzhalter)

  const umschalten = (id: string) =>
    setGewaehlt((alt) => (alt.includes(id) ? alt.filter((x) => x !== id) : [...alt, id]))

  return (
    <div className="vollbild">
      <section className="screen">
        <Button variante="text" className="zurueck" onClick={onZurueck}>
          Zurück
        </Button>
        <h1 className="title">Übungen wählen</h1>
        {platzhalter && <Hinweis>Platzhalter-Übungen. Die echte Liste folgt.</Hinweis>}
        {art === 'classic' && (
          <FilterKnoepfe label="Muskelgruppe" optionen={['Alle', ...MUSKELGRUPPEN]} wert={filter} onWechsel={setFilter} />
        )}
        {gruppen.map(([gruppe, uebungen]) => (
          <div key={gruppe} className="gruppe">
            {filter === 'Alle' && <h2 className="label gruppe__titel">{gruppe}</h2>}
            {uebungen.map((u) => {
              const i = gewaehlt.indexOf(u.id)
              return <AuswahlZeile key={u.id} name={u.name} nummer={i < 0 ? null : i + 1} onTippen={() => umschalten(u.id)} onInfo={() => setDetail(u.id)} />
            })}
          </div>
        ))}
      </section>
      <div className="fuss">
        <Button disabled={gewaehlt.length === 0} onClick={() => onWeiter(gewaehlt)}>
          {gewaehlt.length === 0 ? 'Workout starten' : `Workout starten (${gewaehlt.length})`}
        </Button>
      </div>
      {detail && <UebungDetail id={detail} onZurueck={() => setDetail(null)} />}
    </div>
  )
}
