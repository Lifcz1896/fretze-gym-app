import { useState } from 'react'
import { SegmentTabs } from '../components/SegmentTabs'
import type { Art } from '../data/types'

const ARTEN: { wert: Art; label: string }[] = [
  { wert: 'classic', label: 'Classic' },
  { wert: 'interval', label: 'Interval' },
  { wert: 'mobility', label: 'Mobility' },
]

const BALD: Record<Art, string> = {
  classic: 'Workout Classic kommt in Phase 4.',
  interval: 'Workout Interval kommt in Phase 3.',
  mobility: 'Workout Mobility kommt in Phase 3.',
}

export function Training() {
  const [art, setArt] = useState<Art>('classic')
  return (
    <section className="screen">
      <h1 className="title">Training</h1>
      <SegmentTabs label="Trainingsart" optionen={ARTEN} wert={art} onWechsel={setArt} />
      <p className="leer">{BALD[art]}</p>
    </section>
  )
}
