type Props = { saetze: { gewichtKg: number; wiederholungen: number }[]; koerpergewicht?: boolean }

/** Satz als Text, z. B. „40 kg × 10“ oder „Körpergewicht + 5 kg × 8“. */
export function satzText(gewichtKg: number, wiederholungen: number, koerpergewicht?: boolean): string {
  const kg = String(gewichtKg)
  if (!koerpergewicht) return `${kg} kg × ${wiederholungen}`
  return gewichtKg > 0 ? `Körpergewicht + ${kg} kg × ${wiederholungen}` : `Körpergewicht × ${wiederholungen}`
}

/** Erledigte Sätze einer Übung. */
export function SatzListe({ saetze, koerpergewicht }: Props) {
  if (saetze.length === 0) return null
  return (
    <ol className="saetze" aria-label="Erledigte Sätze">
      {saetze.map((s, i) => (
        <li key={i} className="saetze__zeile">
          <span className="saetze__nr">{i + 1}</span>
          <span>{satzText(s.gewichtKg, s.wiederholungen, koerpergewicht)}</span>
        </li>
      ))}
    </ol>
  )
}
