import { CaretLeft } from '@phosphor-icons/react/dist/csr/CaretLeft'
import { CaretRight } from '@phosphor-icons/react/dist/csr/CaretRight'
import { tagKey } from '../data/kalender'

type Props = {
  jahr: number
  monat: number // 0–11
  markiert: Set<string> // Tage mit Training
  gewaehlt: string | null
  onMonat: (jahr: number, monat: number) => void
  onTag: (key: string) => void
}

const WOCHENTAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

/** Monatsraster, Woche beginnt am Montag. Trainingstage sind gefüllt markiert. */
export function MonatsKalender({ jahr, monat, markiert, gewaehlt, onMonat, onTag }: Props) {
  const erster = new Date(jahr, monat, 1)
  const versatz = (erster.getDay() + 6) % 7 // Montag = 0
  const tage = new Date(jahr, monat + 1, 0).getDate()
  const heute = tagKey(Date.now())
  const titel = erster.toLocaleDateString('de-CH', { month: 'long', year: 'numeric' })
  const wechsel = (d: number) => {
    const n = new Date(jahr, monat + d, 1)
    onMonat(n.getFullYear(), n.getMonth())
  }

  return (
    <div className="kal">
      <div className="kal__kopf">
        <button type="button" className="kal__pfeil" aria-label="Vorheriger Monat" onClick={() => wechsel(-1)}>
          <CaretLeft size={22} weight="bold" aria-hidden />
        </button>
        <span className="kal__titel" aria-live="polite">
          {titel}
        </span>
        <button type="button" className="kal__pfeil" aria-label="Nächster Monat" onClick={() => wechsel(1)}>
          <CaretRight size={22} weight="bold" aria-hidden />
        </button>
      </div>
      <div className="kal__raster" role="grid" aria-label={titel}>
        {WOCHENTAGE.map((w) => (
          <span key={w} className="kal__wt" aria-hidden>
            {w}
          </span>
        ))}
        {Array.from({ length: versatz }, (_, i) => (
          <span key={'l' + i} />
        ))}
        {Array.from({ length: tage }, (_, i) => {
          const key = tagKey(new Date(jahr, monat, i + 1))
          const hat = markiert.has(key)
          const klassen = ['kal__tag', hat && 'kal__tag--training', key === heute && 'kal__tag--heute', key === gewaehlt && 'kal__tag--gewaehlt']
          return (
            <button
              key={key}
              type="button"
              className={klassen.filter(Boolean).join(' ')}
              aria-pressed={key === gewaehlt}
              aria-label={`${i + 1}.${hat ? ', Training' : ''}`}
              onClick={() => onTag(key)}
            >
              {i + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}
