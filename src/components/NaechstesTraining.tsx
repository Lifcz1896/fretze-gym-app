import { ArrowRight } from '@phosphor-icons/react/dist/csr/ArrowRight'

type Props = { name: string; info: string; onTippen: () => void }

/** Grosse Karte oben: das Workout, das am längsten nicht mehr dran war. */
export function NaechstesTraining({ name, info, onTippen }: Props) {
  return (
    <button type="button" className="karte" onClick={onTippen}>
      <span className="karte__ober">Nächstes Training</span>
      <span className="karte__titel">{name}</span>
      <span className="karte__info">{info}</span>
      <span className="karte__pfeil" aria-hidden>
        <ArrowRight size={22} />
      </span>
    </button>
  )
}
