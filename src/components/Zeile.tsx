import type { CSSProperties } from 'react'
import { CaretRight } from '@phosphor-icons/react/dist/csr/CaretRight'

type Props = { titel: string; info?: string; index?: number; onTippen: () => void }

/** Listeneintrag (ersetzt die Karte): Titel in Serif, Info darunter, Pfeil rechts. */
export function Zeile({ titel, info, index, onTippen }: Props) {
  return (
    <button
      type="button"
      className={index === undefined ? 'zeile' : 'zeile zeile--auftritt'}
      style={index === undefined ? undefined : ({ '--i': index } as CSSProperties)}
      onClick={onTippen}
    >
      <span className="zeile__text">
        <span className="zeile__titel">{titel}</span>
        {info && <span className="zeile__info">{info}</span>}
      </span>
      <CaretRight size={20} aria-hidden className="zeile__pfeil" />
    </button>
  )
}
