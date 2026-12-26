import type { Art } from '../types'

export interface Uebung {
  id: string // fest, wird in Sessions und Workouts gespeichert
  name: string
  art: Art
  gruppe: string
  geraet?: string // Classic: womit die Übung gemacht wird
  koerpergewicht?: boolean // Classic: Gewichtsfeld ist Zusatzgewicht (0 = nur Körpergewicht)
  platzhalter: boolean // true, bis die echte Liste da ist
  schritte?: string[] // Erklärung: So geht's
  tipps?: string[] // Erklärung: Darauf achten
  eigene?: boolean // vom User erfasst, ohne Figur
}
