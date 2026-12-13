import { Minus } from '@phosphor-icons/react/dist/csr/Minus'
import { Plus } from '@phosphor-icons/react/dist/csr/Plus'

type Props = {
  label: string
  wert: number
  min: number
  max: number
  schritt: number
  onWechsel: (wert: number) => void
  format?: (wert: number) => string
}

/** Zeile mit Beschriftung, grossem Wert und Knöpfen für − und +. */
export function Zahlenwaehler({ label, wert, min, max, schritt, onWechsel, format = String }: Props) {
  const setze = (w: number) => onWechsel(Math.min(max, Math.max(min, w)))
  return (
    <div className="zahl" role="group" aria-label={label}>
      <span className="zahl__label">{label}</span>
      <button
        type="button"
        className="zahl__knopf"
        aria-label={`${label} verringern`}
        disabled={wert <= min}
        onClick={() => setze(wert - schritt)}
      >
        <Minus size={22} weight="bold" aria-hidden />
      </button>
      <output className="zahl__wert" aria-live="polite">
        {format(wert)}
      </output>
      <button
        type="button"
        className="zahl__knopf"
        aria-label={`${label} erhöhen`}
        disabled={wert >= max}
        onClick={() => setze(wert + schritt)}
      >
        <Plus size={22} weight="bold" aria-hidden />
      </button>
    </div>
  )
}
