// Einzel-Importe halten das Paket klein (nur die genutzten Icons)
import { Barbell } from '@phosphor-icons/react/dist/csr/Barbell'
import { Timer as TimerIcon } from '@phosphor-icons/react/dist/csr/Timer'
import { User } from '@phosphor-icons/react/dist/csr/User'
import { useState } from 'react'
import { TabBar, type TabItem } from '../components/TabBar'
import { ladeProfil } from '../data/profil'
import { useLive } from '../data/useLive'
import { ProfilScreen } from '../screens/ProfilScreen'
import { Timer } from '../screens/Timer'
import { Training } from '../screens/Training'
import { Willkommen } from '../screens/Willkommen'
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

  if (profil === undefined) return null // lädt noch (Sekundenbruchteil)
  if (profil === null) return <Willkommen />

  return (
    <div className="shell">
      <main className="shell__inhalt">
        {bereich === 'training' && <Training />}
        {bereich === 'timer' && <Timer onStart={() => { /* Ablauf-Screens folgen in Schritt 2c */ }} />}
        {bereich === 'profil' && <ProfilScreen profil={profil} />}
      </main>
      <TabBar items={TABS} aktiv={bereich} onWechsel={setBereich} />
    </div>
  )
}
