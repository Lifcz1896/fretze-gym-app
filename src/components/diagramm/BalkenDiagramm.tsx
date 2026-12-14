import { useState } from 'react'
import { useBreite } from './useBreite'

export type Balken = { wert: number; kurz: string; lang: string } // kurz: Achse, lang: Tooltip

type Props = { balken: Balken[]; einheit: (n: number) => string; label: string }

const HOEHE = 168 // entspricht --chart-h
const UNTEN = 24
const OBEN = 8
const LUECKE = 8
const RADIUS = 4

/** Säulen mit 4 px gerundeter Oberkante auf der Grundlinie. Antippen zeigt den Wert. */
export function BalkenDiagramm({ balken, einheit, label }: Props) {
  const [ref, breite] = useBreite<HTMLDivElement>()
  const [aktiv, setAktiv] = useState<number | null>(null)
  const max = Math.max(1, ...balken.map((b) => b.wert))
  const innenH = HOEHE - UNTEN - OBEN
  const bB = balken.length ? (breite - LUECKE * (balken.length - 1)) / balken.length : 0
  const zeigen = aktiv ?? balken.length - 1
  const b = balken[zeigen]

  const saeule = (x: number, h: number) => {
    const y = OBEN + innenH - h
    const r = Math.min(RADIUS, h, bB / 2)
    if (h <= 0) return ''
    return `M${x},${OBEN + innenH}V${y + r}Q${x},${y} ${x + r},${y}H${x + bB - r}Q${x + bB},${y} ${x + bB},${y + r}V${OBEN + innenH}Z`
  }

  return (
    <figure className="diagramm" ref={ref} aria-label={label}>
      {b && (
        <figcaption className="diagramm__wert">
          <span className="diagramm__zahl">{einheit(b.wert)}</span>
          <span className="diagramm__datum">{b.lang}</span>
        </figcaption>
      )}
      {breite > 0 && (
        <svg width={breite} height={HOEHE} className="diagramm__svg" role="img" aria-hidden>
          <line x1={0} x2={breite} y1={OBEN + innenH} y2={OBEN + innenH} className="diagramm__gitter" />
          {balken.map((x, i) => {
            const links = i * (bB + LUECKE)
            const h = (x.wert / max) * innenH
            return (
              <g key={i} onPointerDown={() => setAktiv(i)} className="diagramm__treffer">
                <rect x={links} y={0} width={bB} height={HOEHE} fill="transparent" />
                <path d={saeule(links, h)} className={i === zeigen ? 'diagramm__saeule diagramm__saeule--aktiv' : 'diagramm__saeule'} />
                <text x={links + bB / 2} y={HOEHE - 4} className="diagramm__achse" textAnchor="middle">
                  {x.kurz}
                </text>
              </g>
            )
          })}
        </svg>
      )}
      <table className="nur-vorlesen">
        <tbody>
          {balken.map((x) => (
            <tr key={x.lang}>
              <td>{x.lang}</td>
              <td>{einheit(x.wert)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
