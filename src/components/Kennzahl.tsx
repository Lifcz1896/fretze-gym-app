type Props = { label: string; wert: string; einheit?: string }

/** Grosse Zahl mit Beschriftung, z. B. „Trainings 24“. */
export function Kennzahl({ label, wert, einheit }: Props) {
  return (
    <div className="kennzahl">
      <span className="kennzahl__label">{label}</span>
      <span className="kennzahl__wert">
        {wert}
        {einheit && <span className="kennzahl__einheit"> {einheit}</span>}
      </span>
    </div>
  )
}
