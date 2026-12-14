import { CaretRight } from '@phosphor-icons/react/dist/csr/CaretRight'

type Props = { titel: string; info?: string; onTippen: () => void }

/** Listeneintrag (ersetzt die Karte): Titel in Serif, Info darunter, Pfeil rechts. */
export function Zeile({ titel, info, onTippen }: Props) {
  return (
    <button type="button" className="zeile" onClick={onTippen}>
      <span className="zeile__text">
        <span className="zeile__titel">{titel}</span>
        {info && <span className="zeile__info">{info}</span>}
      </span>
      <CaretRight size={20} aria-hidden className="zeile__pfeil" />
    </button>
  )
}
