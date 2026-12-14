type Props = {
  optionen: string[]
  wert: string
  onWechsel: (wert: string) => void
  label: string
}

/** Reihe von Filter-Knöpfen, seitlich wischbar. Genau einer ist aktiv. */
export function FilterKnoepfe({ optionen, wert, onWechsel, label }: Props) {
  return (
    <div className="filter" role="group" aria-label={label}>
      {optionen.map((o) => (
        <button key={o} type="button" aria-pressed={o === wert} className="filter__knopf" onClick={() => onWechsel(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}
