import { area, curveMonotoneX, line } from 'd3-shape'
import { useId, useState, type PointerEvent } from 'react'
import { useBreite } from './useBreite'

export type Punkt = { x: number; y: number; text: string } // text: Beschriftung im Tooltip

type Props = { punkte: Punkt[]; xText: (x: number) => string; label: string }

const RAND = { oben: 12, unten: 24, links: 36, rechts: 8 }
const HOEHE = 168 // entspricht --chart-h

/** Flächendiagramm im Bklit-Stil: weiche Linie, Fläche blendet zur Grundlinie aus,
 *  nur waagrechte Hilfslinien, Antippen zeigt den nächsten Wert. */
export function FlaechenDiagramm({ punkte, xText, label }: Props) {
  const [ref, breite] = useBreite<HTMLDivElement>()
  const verlauf = useId()
  const [aktiv, setAktiv] = useState<number | null>(null)

  const ys = punkte.map((p) => p.y)
  const min = Math.min(...ys)
  const max = Math.max(...ys)
  const spanne = max - min || Math.max(1, max * 0.1)
  const yMin = Math.max(0, Math.floor(min - spanne * 0.2))
  const yMax = Math.ceil(max + spanne * 0.2)
  const xMin = punkte[0]?.x ?? 0
  const xMax = punkte.at(-1)?.x ?? 1
  const innenB = Math.max(0, breite - RAND.links - RAND.rechts)
  const innenH = HOEHE - RAND.oben - RAND.unten
  const sx = (x: number) => RAND.links + (xMax === xMin ? innenB / 2 : ((x - xMin) / (xMax - xMin)) * innenB)
  const sy = (y: number) => RAND.oben + innenH - ((y - yMin) / (yMax - yMin)) * innenH
  const grund = RAND.oben + innenH

  const pfadLinie = line<Punkt>().x((p) => sx(p.x)).y((p) => sy(p.y)).curve(curveMonotoneX)(punkte) ?? ''
  const pfadFlaeche = area<Punkt>().x((p) => sx(p.x)).y0(grund).y1((p) => sy(p.y)).curve(curveMonotoneX)(punkte) ?? ''
  const hilfslinien = [yMin, (yMin + yMax) / 2, yMax].map((v) => Math.round(v))

  const zeigen = aktiv ?? punkte.length - 1 // ohne Antippen: letzter Wert
  const p = punkte[zeigen]

  const waehlen = (e: PointerEvent<SVGRectElement>) => {
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left + RAND.links
    let best = 0
    punkte.forEach((q, i) => {
      if (Math.abs(sx(q.x) - x) < Math.abs(sx(punkte[best].x) - x)) best = i
    })
    setAktiv(best)
  }

  return (
    <figure className="diagramm" ref={ref} aria-label={label}>
      {p && (
        <figcaption className="diagramm__wert">
          <span className="diagramm__zahl">{p.text}</span>
          <span className="diagramm__datum">{xText(p.x)}</span>
        </figcaption>
      )}
      {breite > 0 && (
        <svg width={breite} height={HOEHE} className="diagramm__svg" role="img" aria-hidden>
          <defs>
            <linearGradient id={verlauf} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="diagramm__stopp-oben" />
              <stop offset="100%" className="diagramm__stopp-unten" />
            </linearGradient>
          </defs>
          {hilfslinien.map((v) => (
            <g key={v}>
              <line x1={RAND.links} x2={breite - RAND.rechts} y1={sy(v)} y2={sy(v)} className="diagramm__gitter" />
              <text x={RAND.links - 6} y={sy(v)} className="diagramm__achse" textAnchor="end" dominantBaseline="middle">
                {v}
              </text>
            </g>
          ))}
          {punkte.length > 1 && (
            <>
              <path d={pfadFlaeche} fill={`url(#${verlauf})`} />
              <path d={pfadLinie} className="diagramm__linie" />
            </>
          )}
          {p && (
            <>
              <line x1={sx(p.x)} x2={sx(p.x)} y1={RAND.oben} y2={grund} className="diagramm__fadenkreuz" />
              <circle cx={sx(p.x)} cy={sy(p.y)} r={5} className="diagramm__punkt" />
            </>
          )}
          {punkte.length > 0 && (
            <>
              <text x={RAND.links} y={HOEHE - 4} className="diagramm__achse">
                {xText(xMin)}
              </text>
              {xMax !== xMin && (
                <text x={breite - RAND.rechts} y={HOEHE - 4} className="diagramm__achse" textAnchor="end">
                  {xText(xMax)}
                </text>
              )}
            </>
          )}
          <rect
            x={RAND.links}
            y={0}
            width={innenB}
            height={HOEHE}
            fill="transparent"
            className="diagramm__treffer"
            onPointerDown={waehlen}
            onPointerMove={(e) => e.buttons > 0 || e.pointerType === 'mouse' ? waehlen(e) : undefined}
          />
        </svg>
      )}
      <table className="nur-vorlesen">
        <tbody>
          {punkte.map((q) => (
            <tr key={q.x}>
              <td>{xText(q.x)}</td>
              <td>{q.text}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
