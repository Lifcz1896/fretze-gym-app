import type { Icon } from '@phosphor-icons/react'

export type TabItem<T extends string> = { wert: T; label: string; icon: Icon }

type Props<T extends string> = {
  items: TabItem<T>[]
  aktiv: T
  onWechsel: (wert: T) => void
}

/** Tab-Leiste unten: Training, Timer, Profil. */
export function TabBar<T extends string>({ items, aktiv, onWechsel }: Props<T>) {
  return (
    <nav className="tabbar" aria-label="Hauptnavigation">
      {items.map(({ wert, label, icon: IconKomponente }) => (
        <button
          key={wert}
          type="button"
          className="tabbar__item"
          aria-current={wert === aktiv ? 'page' : undefined}
          onClick={() => onWechsel(wert)}
        >
          <IconKomponente size={24} weight={wert === aktiv ? 'bold' : 'regular'} aria-hidden />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}
