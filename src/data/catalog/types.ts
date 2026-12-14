import type { Art } from '../types'

export interface Uebung {
  id: string // fest, wird in Sessions und Workouts gespeichert
  name: string
  art: Art
  gruppe: string
  platzhalter: boolean // true, bis die echte Liste da ist
}
