type Props = {
  name: string
  nummer: number | null // Position in der Auswahl, null = nicht gewählt
  onTippen: () => void
}

/** Zeile zum An- und Abwählen. Gewählte Zeilen zeigen ihre Reihenfolge-Nummer. */
export function AuswahlZeile({ name, nummer, onTippen }: Props) {
  const gewaehlt = nummer !== null
  return (
    <button type="button" role="checkbox" aria-checked={gewaehlt} className="wahl" onClick={onTippen}>
      <span className="wahl__name">{name}</span>
      <span className="wahl__marke" aria-hidden>
        {gewaehlt ? nummer : ''}
      </span>
    </button>
  )
}
