import { Info } from '@phosphor-icons/react/dist/csr/Info'
import type { ReactNode } from 'react'

/** Einzeiliger Hinweis auf Hellgrau, z. B. zum gesperrten Bildschirm. */
export function Hinweis({ children }: { children: ReactNode }) {
  return (
    <p className="hinweis">
      <Info size={20} aria-hidden className="hinweis__icon" />
      <span>{children}</span>
    </p>
  )
}
