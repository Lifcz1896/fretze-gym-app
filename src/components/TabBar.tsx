import type { CSSProperties } from 'react'
import type { Icon } from '@phosphor-icons/react'

export type TabItem<T extends string> = { wert: T; label: string; icon: Icon }

type Props<T extends string> = {
  items: TabItem<T>[]
  aktiv: T
  onWechsel: (wert: T) => void
}

/** Tab-Leiste unten: Training, Timer, Profil. Die Markierung gleitet zum aktiven Tab. */
export function TabBar<T extends string>({ items, aktiv, onWechsel }: Props<T>) {
  const index = Math.max(0, items.findIndex((t) => t.wert === aktiv))
  return (
    <nav className="tabbar" aria-label="Hauptnavigation" style={{ '--tab-i': index, '--tab-n': items.length } as CSSProperties}>
      <span className="tabbar__marke" aria-hidden />
      {items.map(({ wert, label, icon: IconKomponente }) => {
        const an = wert === aktiv
        return (
          <button
            key={wert}
            type="button"
            className="tabbar__item"
            aria-current={an ? 'page' : undefined}
            onClick={() => onWechsel(wert)}
          >
            <span key={an ? 'an' : 'aus'} className={an ? 'tabbar__icon tabbar__icon--pop' : 'tabbar__icon'}>
              <IconKomponente size={24} weight={an ? 'bold' : 'regular'} aria-hidden />
            </span>
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
