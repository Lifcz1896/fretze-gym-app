import type { CSSProperties } from 'react'

type Option<T extends string> = { wert: T; label: string }

type Props<T extends string> = {
  optionen: Option<T>[]
  wert: T
  onWechsel: (wert: T) => void
  label: string
}

/**
 * Segment-Schalter, z. B. Classic / Interval / Mobility.
 * Die Markierung folgt `--seg-pos` (wird beim Wischen von aussen gesetzt), sonst dem gewählten Wert.
 */
export function SegmentTabs<T extends string>({ optionen, wert, onWechsel, label }: Props<T>) {
  const i = Math.max(0, optionen.findIndex((o) => o.wert === wert))
  return (
    <div className="seg" role="tablist" aria-label={label} style={{ '--seg-i': i, '--seg-n': optionen.length } as CSSProperties}>
      <span className="seg__marke" aria-hidden />
      {optionen.map((o) => (
        <button
          key={o.wert}
          type="button"
          role="tab"
          aria-selected={o.wert === wert}
          className="seg__tab"
          onClick={() => onWechsel(o.wert)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
