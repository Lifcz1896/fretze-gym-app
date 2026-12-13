type Option<T extends string> = { wert: T; label: string }

type Props<T extends string> = {
  optionen: Option<T>[]
  wert: T
  onWechsel: (wert: T) => void
  label: string
}

/** Segment-Tabs oben, z. B. Classic / Interval / Mobility. */
export function SegmentTabs<T extends string>({ optionen, wert, onWechsel, label }: Props<T>) {
  return (
    <div className="seg" role="tablist" aria-label={label}>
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
