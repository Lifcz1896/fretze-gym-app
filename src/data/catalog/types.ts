import type { Art } from '../types'

export interface Uebung {
  id: string // fest, wird in Sessions und Workouts gespeichert
  name: string
  art: Art
  gruppe: string
  platzhalter: boolean // true, bis die echte Liste da ist
  schritte?: string[] // Erklärung: So geht's
  tipps?: string[] // Erklärung: Darauf achten
}
