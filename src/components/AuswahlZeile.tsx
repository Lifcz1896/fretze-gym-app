import { Info } from '@phosphor-icons/react/dist/csr/Info'
import { Figur, hatFigur } from './figur/Figur'

type Props = {
  id: string
  name: string
  nummer: number | null // Position in der Auswahl, null = nicht gewählt
  onTippen: () => void
  onInfo: () => void
}

/** Zeile zum An- und Abwählen. Gewählte Zeilen zeigen ihre Reihenfolge-Nummer.
 *  Das ⓘ öffnet die Erklärung der Übung. Links ein kleines Standbild der Bewegung. */
export function AuswahlZeile({ id, name, nummer, onTippen, onInfo }: Props) {
  const gewaehlt = nummer !== null
  return (
    <div className="wahl">
      <button type="button" role="checkbox" aria-checked={gewaehlt} className="wahl__knopf" onClick={onTippen}>
        {hatFigur(id) ? <Figur id={id} klein /> : <span className="figur--klein" aria-hidden />}
        <span className="wahl__name">{name}</span>
      </button>
      <button type="button" className="wahl__info" aria-label={`${name} erklären`} onClick={onInfo}>
        <Info size={22} aria-hidden />
      </button>
      <button type="button" className="wahl__knopf wahl__rechts" tabIndex={-1} aria-hidden onClick={onTippen}>
        <span className={`wahl__marke${gewaehlt ? ' wahl__marke--an' : ''}`}>{gewaehlt ? nummer : ''}</span>
      </button>
    </div>
  )
}
