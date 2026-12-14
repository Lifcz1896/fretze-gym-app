import { useEffect, useState } from 'react'
import { Feier } from '../components/Feier'
import { uebung } from '../data/catalog'
import { neuerRekord } from '../data/saetze'
import type { ClassicErgebnis } from './ClassicLauf'

type Props = ClassicErgebnis & { onFertig: () => void }

export function ClassicEnde({ sessionId, name, dauerSek, saetze, bewegtKg, onFertig }: Props) {
  const [rekord, setRekord] = useState<string | null>(null)
  useEffect(() => {
    void neuerRekord(sessionId).then((r) => r && setRekord(`Neuer Rekord: ${uebung(r.uebungId)?.name ?? r.uebungId} ${r.kg} kg`))
  }, [sessionId])
  return (
    <Feier
      name={name ?? 'Classic'}
      zahlen={[
        { label: 'Dauer', wert: Math.max(1, Math.round(dauerSek / 60)), einheit: 'Min.' },
        { label: 'Sätze', wert: saetze },
        { label: 'Bewegt', wert: Math.round(bewegtKg), einheit: 'kg' },
      ]}
      rekord={rekord}
      onFertig={onFertig}
    />
  )
}
