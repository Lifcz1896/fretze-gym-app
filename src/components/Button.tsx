import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: 'primaer' | 'sekundaer' | 'text'
}

/** Primär: genau einer pro Screen. Sekundär: umrandet. Text: nur Schrift. */
export function Button({ variante = 'primaer', className = '', type = 'button', ...rest }: Props) {
  return <button type={type} className={`btn btn--${variante} ${className}`} {...rest} />
}
