import { useId, type InputHTMLAttributes } from 'react'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string
  fehler?: string
}

/** Eingabefeld mit Beschriftung oberhalb, Fehlertext darunter. */
export function TextField({ label, fehler, className = '', ...rest }: Props) {
  const id = useId()
  return (
    <div className={`field ${className}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input id={id} className="field__input" aria-invalid={!!fehler} {...rest} />
      {fehler && <p className="field__fehler">{fehler}</p>}
    </div>
  )
}
