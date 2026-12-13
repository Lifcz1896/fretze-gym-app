import { SegmentTabs } from '../components/SegmentTabs'
import { setzeDarstellung } from '../data/profil'
import type { Darstellung, Profil } from '../data/types'

const DARSTELLUNGEN: { wert: Darstellung; label: string }[] = [
  { wert: 'hell', label: 'Hell' },
  { wert: 'navy', label: 'Navy' },
]

export function ProfilScreen({ profil }: { profil: Profil }) {
  return (
    <section className="screen">
      <p className="label">Profil</p>
      <h1 className="title">{profil.name}</h1>
      <h2 className="label screen__abstand">Darstellung</h2>
      <SegmentTabs
        label="Darstellung"
        optionen={DARSTELLUNGEN}
        wert={profil.darstellung}
        onWechsel={(d) => void setzeDarstellung(d)}
      />
      <p className="leer">Fortschritt, Kalender und Backup kommen in Phase 5.</p>
    </section>
  )
}
