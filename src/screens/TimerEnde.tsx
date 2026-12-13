import { Button } from '../components/Button'
import { mmss } from '../timer/format'

type Props = { dauerSek: number; runden: number; uebungen: number; onFertig: () => void }

export function TimerEnde({ dauerSek, runden, uebungen, onFertig }: Props) {
  return (
    <section className="screen screen--voll">
      <h1 className="title">Geschafft.</h1>
      <p className="ende__zeit">{mmss(dauerSek)}</p>
      <p className="label">
        {runden} {runden === 1 ? 'Runde' : 'Runden'} mit je {uebungen} {uebungen === 1 ? 'Übung' : 'Übungen'}
      </p>
      <Button className="screen__aktion" onClick={onFertig}>
        Fertig
      </Button>
    </section>
  )
}
