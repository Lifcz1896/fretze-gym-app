import { Minus } from '@phosphor-icons/react/dist/csr/Minus'
import { Plus } from '@phosphor-icons/react/dist/csr/Plus'
import { useEffect, useId, useState } from 'react'

type Props = {
  label: string
  wert: number
  min: number
  max: number
  schritt: number
  dezimal?: boolean // erlaubt Kommazahlen (Gewicht)
  onWechsel: (wert: number) => void
}

const zeigen = (w: number) => String(Math.round(w * 100) / 100)

/** Wie der Zahlenwähler, aber die Zahl lässt sich auch antippen und direkt eintippen. */
export function ZahlFeld({ label, wert, min, max, schritt, dezimal = false, onWechsel }: Props) {
  const id = useId()
  const [text, setText] = useState(zeigen(wert))
  const [fokus, setFokus] = useState(false)
  useEffect(() => {
    if (!fokus) setText(zeigen(wert))
  }, [wert, fokus])

  const setze = (w: number) => onWechsel(Math.min(max, Math.max(min, dezimal ? Math.round(w * 100) / 100 : Math.round(w))))
  const uebernehmen = () => {
    setFokus(false)
    const w = parseFloat(text.replace(',', '.'))
    if (Number.isFinite(w)) setze(w)
    else setText(zeigen(wert))
  }

  return (
    <div className="zahl" role="group" aria-labelledby={id}>
      <label className="zahl__label" id={id} htmlFor={id + 'w'}>
        {label}
      </label>
      <button type="button" className="zahl__knopf" aria-label={`${label} verringern`} disabled={wert <= min} onClick={() => setze(wert - schritt)}>
        <Minus size={22} weight="bold" aria-hidden />
      </button>
      <input
        id={id + 'w'}
        className="zahl__wert zahl__eingabe"
        inputMode={dezimal ? 'decimal' : 'numeric'}
        enterKeyHint="done"
        value={text}
        placeholder={zeigen(wert)}
        onFocus={() => {
          // Feld leeren, damit man direkt die neue Zahl tippt. Bleibt es leer, gilt der alte Wert.
          setFokus(true)
          setText('')
        }}
        onChange={(e) => setText(e.target.value)}
        onBlur={uebernehmen}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      />
      <button type="button" className="zahl__knopf" aria-label={`${label} erhöhen`} disabled={wert >= max} onClick={() => setze(wert + schritt)}>
        <Plus size={22} weight="bold" aria-hidden />
      </button>
    </div>
  )
}
