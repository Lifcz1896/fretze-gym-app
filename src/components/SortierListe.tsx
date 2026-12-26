import { DotsSixVertical } from '@phosphor-icons/react/dist/csr/DotsSixVertical'
import { Trash } from '@phosphor-icons/react/dist/csr/Trash'
import { Info } from '@phosphor-icons/react/dist/csr/Info'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

type Eintrag = { id: string; name: string }

type Props = {
  eintraege: Eintrag[]
  onNeueReihenfolge: (ids: string[]) => void
  onInfo?: (id: string) => void
  onEntfernen?: (id: string) => void // Wischen nach links zeigt den Abfalleimer
}

const OFFEN = 80 // px, so weit gleitet die Zeile für den Abfalleimer zur Seite

/** Liste, die sich über den Griff rechts per Ziehen umordnen lässt. Nach links wischen zeigt den Abfalleimer. */
export function SortierListe({ eintraege, onNeueReihenfolge, onInfo, onEntfernen }: Props) {
  const listeRef = useRef<HTMLOListElement>(null)
  const [ziehtId, setZiehtId] = useState<string | null>(null)
  const [versatz, setVersatz] = useState(0)
  const start = useRef({ y: 0, index: 0, hoehe: 0 })
  const [offenId, setOffenId] = useState<string | null>(null)
  const [wisch, setWisch] = useState<{ id: string; dx: number } | null>(null)
  const wischStart = useRef({ x: 0, y: 0, basis: 0, aktiv: false, bewegt: false })
  const darfLoeschen = !!onEntfernen && eintraege.length > 1

  const wischRunter = (e: PointerEvent<HTMLDivElement>, id: string) => {
    if (!darfLoeschen) return
    wischStart.current = { x: e.clientX, y: e.clientY, basis: offenId === id ? -OFFEN : 0, aktiv: false, bewegt: false }
    setWisch({ id, dx: wischStart.current.basis })
  }
  const wischBewegen = (e: PointerEvent<HTMLDivElement>) => {
    if (!wisch) return
    const w = wischStart.current
    const dx = e.clientX - w.x
    const dy = e.clientY - w.y
    if (!w.aktiv) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return setWisch(null) // senkrecht: scrollen
      if (Math.abs(dx) < 8) return
      w.aktiv = true
      w.bewegt = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    setWisch({ id: wisch.id, dx: Math.max(-OFFEN * 1.3, Math.min(0, w.basis + dx)) })
  }
  const wischLos = () => {
    if (!wisch) return
    if (wischStart.current.aktiv) setOffenId(wisch.dx < -OFFEN / 2 ? wisch.id : null)
    setWisch(null)
  }
  const versatzX = (id: string) => (wisch?.id === id && wischStart.current.aktiv ? wisch.dx : offenId === id ? -OFFEN : 0)

  const runter = (e: PointerEvent<HTMLSpanElement>, id: string, index: number) => {
    const zeile = (e.currentTarget.closest('li') as HTMLLIElement).getBoundingClientRect()
    start.current = { y: e.clientY, index, hoehe: zeile.height }
    e.currentTarget.setPointerCapture(e.pointerId)
    setZiehtId(id)
    setVersatz(0)
  }

  const bewegen = (e: PointerEvent<HTMLSpanElement>) => {
    if (!ziehtId) return
    const dy = e.clientY - start.current.y
    const schritte = Math.round(dy / start.current.hoehe)
    const ziel = Math.max(0, Math.min(eintraege.length - 1, start.current.index + schritte))
    const aktuell = eintraege.findIndex((x) => x.id === ziehtId)
    if (ziel !== aktuell) {
      const ids = eintraege.map((x) => x.id)
      ids.splice(aktuell, 1)
      ids.splice(ziel, 0, ziehtId)
      onNeueReihenfolge(ids)
    }
    setVersatz(dy - (ziel - start.current.index) * start.current.hoehe)
  }

  const los = () => {
    setZiehtId(null)
    setVersatz(0)
  }

  // Für Bedienung ohne Ziehen (z. B. VoiceOver): mit Pfeiltasten verschieben
  const tasten = (e: KeyboardEvent, index: number) => {
    const ziel = e.key === 'ArrowUp' ? index - 1 : e.key === 'ArrowDown' ? index + 1 : -1
    if (ziel < 0 || ziel >= eintraege.length) return
    e.preventDefault()
    const ids = eintraege.map((x) => x.id)
    const [x] = ids.splice(index, 1)
    ids.splice(ziel, 0, x)
    onNeueReihenfolge(ids)
  }

  return (
    <ol className="sort" ref={listeRef}>
      {eintraege.map((x, i) => (
        <li
          key={x.id}
          className={`sort__zeile${x.id === ziehtId ? ' sort__zeile--zieht' : ''}`}
          style={x.id === ziehtId ? { transform: `translateY(${versatz}px)` } : undefined}
        >
          {darfLoeschen && (
            <button
              type="button"
              className="sort__loeschen"
              aria-label={`${x.name} entfernen`}
              tabIndex={offenId === x.id ? 0 : -1}
              onClick={() => {
                setOffenId(null)
                onEntfernen?.(x.id)
              }}
            >
              <Trash size={24} weight="bold" aria-hidden />
            </button>
          )}
          <div
            className={`sort__inhalt${wisch?.id === x.id && wischStart.current.aktiv ? ' sort__inhalt--wischt' : ''}`}
            style={{ transform: `translateX(${versatzX(x.id)}px)` }}
            onPointerDown={(e) => wischRunter(e, x.id)}
            onPointerMove={wischBewegen}
            onPointerUp={wischLos}
            onPointerCancel={wischLos}
          >
            <span className="sort__nr">{i + 1}</span>
            <button
              type="button"
              className="sort__name"
              onClick={() => {
                if (wischStart.current.bewegt) return void (wischStart.current.bewegt = false)
                if (offenId) return setOffenId(null)
                onInfo?.(x.id)
              }}
            >
              {x.name}
            </button>
            {onInfo && (
              <button type="button" className="sort__info" aria-label={`${x.name} erklären`} onClick={() => onInfo(x.id)}>
                <Info size={22} aria-hidden />
              </button>
            )}
            <span
              className="sort__griff"
              role="button"
              tabIndex={0}
              aria-label={`${x.name} verschieben`}
              onPointerDown={(e) => {
                e.stopPropagation()
                runter(e, x.id, i)
              }}
              onPointerMove={bewegen}
              onPointerUp={los}
              onPointerCancel={los}
              onKeyDown={(e) => tasten(e, i)}
            >
              <DotsSixVertical size={24} weight="bold" aria-hidden />
            </span>
          </div>
        </li>
      ))}
    </ol>
  )
}
