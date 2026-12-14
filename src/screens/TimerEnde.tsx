import { Feier } from '../components/Feier'

type Props = { name?: string; dauerSek: number; runden: number; uebungen: number; onFertig: () => void }

export function TimerEnde({ name, dauerSek, runden, uebungen, onFertig }: Props) {
  return (
    <Feier
      name={name ?? 'Interval'}
      zahlen={[
        { label: 'Dauer', wert: Math.max(1, Math.round(dauerSek / 60)), einheit: 'Min.' },
        { label: 'Runden', wert: runden },
        { label: 'Übungen', wert: uebungen },
      ]}
      onFertig={onFertig}
    />
  )
}
