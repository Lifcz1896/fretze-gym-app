// Einzel-Importe halten das Paket klein (nur die genutzten Icons)
import { Barbell } from '@phosphor-icons/react/dist/csr/Barbell'
import { Timer as TimerIcon } from '@phosphor-icons/react/dist/csr/Timer'
import { User } from '@phosphor-icons/react/dist/csr/User'
import { useCallback, useState } from 'react'
import { TabBar, type TabItem } from '../components/TabBar'
import { ladeProfil } from '../data/profil'
import { useLive } from '../data/useLive'
import { ProfilScreen } from '../screens/ProfilScreen'
import { Timer } from '../screens/Timer'
import { TimerEnde } from '../screens/TimerEnde'
import { TimerLauf } from '../screens/TimerLauf'
import { Training } from '../screens/Training'
import { Willkommen } from '../screens/Willkommen'
import { speichereSession } from '../data/sessions'
import type { Einstellungen } from '../timer/einstellungen'
import { audioEntsperren } from '../timer/sounds'
import { useDarstellung } from './useDarstellung'

type Bereich = 'training' | 'timer' | 'profil'

const TABS: TabItem<Bereich>[] = [
  { wert: 'training', label: 'Training', icon: Barbell },
  { wert: 'timer', label: 'Timer', icon: TimerIcon },
  { wert: 'profil', label: 'Profil', icon: User },
]

export function App() {
  const profil = useLive(ladeProfil)
  const [bereich, setBereich] = useState<Bereich>('training')
  useDarstellung(profil?.darstellung ?? 'hell')
  const [lauf, setLauf] = useState<Einstellungen | null>(null)
  const [ende, setEnde] = useState<{ e: Einstellungen; dauerSek: number } | null>(null)

  const starten = (e: Einstellungen) => {
    void audioEntsperren() // muss direkt im Tippen auf „Start“ passieren (iOS)
    setLauf(e)
  }

  const fertig = useCallback(
    ({ start, ende: stop }: { start: number; ende: number }) => {
      if (!lauf) return
      const { belastung, pause, runden, rundenpause } = lauf
      // Eigenständiger Timer zählt als Interval-Training ohne Übungen
      void speichereSession({ art: 'interval', start, ende: stop, timer: { belastung, pause, runden, rundenpause } })
      setEnde({ e: lauf, dauerSek: (stop - start) / 1000 })
      setLauf(null)
    },
    [lauf],
  )
  const abbrechen = useCallback(() => setLauf(null), [])

  if (profil === undefined) return null // lädt noch (Sekundenbruchteil)
  if (profil === null) return <Willkommen />
  if (lauf) return <TimerLauf konfig={lauf} onFertig={fertig} onAbbruch={abbrechen} />
  if (ende)
    return (
      <TimerEnde name="Timer" dauerSek={ende.dauerSek} runden={ende.e.runden} uebungen={ende.e.uebungen} onFertig={() => setEnde(null)} />
    )

  return (
    <div className="shell">
      <main className="shell__inhalt">
        {bereich === 'training' && <Training />}
        {bereich === 'timer' && <Timer onStart={starten} />}
        {bereich === 'profil' && <ProfilScreen profil={profil} />}
      </main>
      <TabBar items={TABS} aktiv={bereich} onWechsel={setBereich} />
    </div>
  )
}
