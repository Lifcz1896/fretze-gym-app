import type { Phase } from '../timer/engine'

const ETIKETT: Record<Exclude<Phase, 'countdown'>, string> = {
  belastung: 'Belastung',
  pause: 'Pause',
  rundenpause: 'Rundenpause',
}

type Props = {
  phase: Phase
  rest: string
  fortschritt: number // 0..1
  oben: [string, string]
  aktuell: string
  danach: string
}

/** Timer-Anzeige gemäss DESIGN.md: Etikett, Restzeit, Balken, aktuelle und nächste Übung. */
export function TimerAnzeige({ phase, rest, fortschritt, oben, aktuell, danach }: Props) {
  return (
    <div className={`ta ta--${phase}`}>
      <div className="ta__oben">
        <span>{oben[0]}</span>
        <span>{oben[1]}</span>
      </div>
      {phase === 'countdown' ? (
        <p className="ta__etikett ta__etikett--leise">Gleich geht's los</p>
      ) : (
        <p className="ta__etikett">{ETIKETT[phase]}</p>
      )}
      <p className="ta__zeit" aria-live="off">
        {rest}
      </p>
      <div className="ta__balken" aria-hidden>
        <div style={{ transform: `scaleX(${fortschritt})` }} />
      </div>
      <p className="ta__aktuell">{aktuell}</p>
      <p className="ta__danach">{danach}</p>
    </div>
  )
}
