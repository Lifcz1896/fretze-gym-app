type Props = {
  saetze: { gewichtKg: number; wiederholungen: number }[]
  koerpergewicht?: boolean
  aktiv?: number | null // Satz, der gerade geändert wird
  onTippen?: (index: number) => void // Satz antippen, um ihn zu ändern
}

/** Satz als Text, z. B. „40 kg × 10“ oder „Körpergewicht + 5 kg × 8“. */
export function satzText(gewichtKg: number, wiederholungen: number, koerpergewicht?: boolean): string {
  const kg = String(gewichtKg)
  if (!koerpergewicht) return `${kg} kg × ${wiederholungen}`
  return gewichtKg > 0 ? `Körpergewicht + ${kg} kg × ${wiederholungen}` : `Körpergewicht × ${wiederholungen}`
}

/** Erledigte Sätze einer Übung. */
export function SatzListe({ saetze, koerpergewicht, aktiv = null, onTippen }: Props) {
  if (saetze.length === 0) return null
  return (
    <ol className="saetze" aria-label="Erledigte Sätze">
      {saetze.map((s, i) => (
        <li key={i}>
          <button
            type="button"
            className={`saetze__zeile${i === aktiv ? ' saetze__zeile--aktiv' : ''}`}
            aria-label={`Satz ${i + 1} ändern: ${satzText(s.gewichtKg, s.wiederholungen, koerpergewicht)}`}
            disabled={!onTippen}
            onClick={() => onTippen?.(i)}
          >
            <span className="saetze__nr">{i + 1}</span>
            <span>{satzText(s.gewichtKg, s.wiederholungen, koerpergewicht)}</span>
            {onTippen && <span className="saetze__aendern">{i === aktiv ? 'wird geändert' : 'ändern'}</span>}
          </button>
        </li>
      ))}
    </ol>
  )
}
