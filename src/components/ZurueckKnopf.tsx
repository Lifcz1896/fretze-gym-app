import { CaretLeft } from '@phosphor-icons/react/dist/csr/CaretLeft'

type Props = { onClick: () => void; versteckt?: boolean }

/** Runder Zurück-Knopf oben links. */
export function ZurueckKnopf({ onClick, versteckt = false }: Props) {
  return (
    <button
      type="button"
      className="zurueck-knopf"
      aria-label="Zurück"
      tabIndex={versteckt ? -1 : undefined}
      aria-hidden={versteckt || undefined}
      onClick={onClick}
    >
      <CaretLeft size={22} weight="bold" aria-hidden />
    </button>
  )
}
