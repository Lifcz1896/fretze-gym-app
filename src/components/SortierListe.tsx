import { DotsSixVertical } from '@phosphor-icons/react/dist/csr/DotsSixVertical'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

type Eintrag = { id: string; name: string }

type Props = {
  eintraege: Eintrag[]
  onNeueReihenfolge: (ids: string[]) => void
  onInfo?: (id: string) => void
}

/** Liste, die sich über den Griff rechts per Ziehen umordnen lässt. */
export function SortierListe({ eintraege, onNeueReihenfolge, onInfo }: Props) {
  const listeRef = useRef<HTMLOListElement>(null)
  const [ziehtId, setZiehtId] = useState<string | null>(null)
  const [versatz, setVersatz] = useState(0)
  const start = useRef({ y: 0, index: 0, hoehe: 0 })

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
          <span className="sort__nr">{i + 1}</span>
          <button type="button" className="sort__name" onClick={() => onInfo?.(x.id)}>
            {x.name}
          </button>
          <span
            className="sort__griff"
            role="button"
            tabIndex={0}
            aria-label={`${x.name} verschieben`}
            onPointerDown={(e) => runter(e, x.id, i)}
            onPointerMove={bewegen}
            onPointerUp={los}
            onPointerCancel={los}
            onKeyDown={(e) => tasten(e, i)}
          >
            <DotsSixVertical size={24} weight="bold" aria-hidden />
          </span>
        </li>
      ))}
    </ol>
  )
}
