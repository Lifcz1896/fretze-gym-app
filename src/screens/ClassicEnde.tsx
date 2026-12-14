import { Button } from '../components/Button'
import { mmss } from '../timer/format'
import type { ClassicErgebnis } from './ClassicLauf'

type Props = ClassicErgebnis & { onFertig: () => void }

export function ClassicEnde({ dauerSek, saetze, bewegtKg, onFertig }: Props) {
  return (
    <section className="screen screen--voll">
      <h1 className="title">Geschafft.</h1>
      <p className="ende__zeit">{mmss(dauerSek)}</p>
      <p className="label">
        {saetze} {saetze === 1 ? 'Satz' : 'Sätze'}, {Math.round(bewegtKg).toLocaleString('de-CH')} kg bewegt
      </p>
      <Button className="screen__aktion" onClick={onFertig}>
        Fertig
      </Button>
    </section>
  )
}
