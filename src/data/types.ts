// Datenmodell (fixiert in Phase 1c). Änderungen nur nach Rückfrage.

export type Art = 'classic' | 'interval' | 'mobility'
export type Darstellung = 'hell' | 'navy'

/** Ein Profil pro Gerät. */
export interface Profil {
  id: 'ich'
  name: string
  darstellung: Darstellung
  erstelltAm: number // Zeitstempel (ms)
}

/** Timer-Einstellungen in Sekunden. */
export interface TimerEinstellung {
  belastung: number
  pause: number
  runden: number
  rundenpause: number
}

/** Übung innerhalb eines gespeicherten Workouts. */
export interface WorkoutUebung {
  uebungId: string // verweist auf den Katalog im Code
  sets: number // nur Classic, Standard 3
}

/** Gespeicherte Vorlage, z. B. „Oberkörper A“. */
export interface Workout {
  id: string
  name: string
  art: Art
  favorit: boolean
  uebungen: WorkoutUebung[]
  timer?: TimerEinstellung
  erstelltAm: number
}

/** Ein absolviertes Training. */
export interface Session {
  id: string
  art: Art
  workoutId?: string
  start: number
  ende?: number
  timer?: TimerEinstellung // Kopie der Einstellungen zum Zeitpunkt des Trainings
  uebungIds: string[]
}

/** Ein Satz bei Workout Classic. */
export interface Satz {
  id: string
  sessionId: string
  uebungId: string
  nummer: number
  gewichtKg: number
  wiederholungen: number
  zeitpunkt: number
}

/** Körpergewicht, ein Eintrag pro Tag (ergänzt in Phase 5d). */
export interface Koerpergewicht {
  datum: string // Tag in lokaler Zeit, z. B. „2026-12-14“
  kg: number
  zeitpunkt: number // wann eingetragen (ms)
}

export const STANDARD_SETS = 3

/** Eine selbst erfasste Übung (ohne Figur). Wird nie ganz gelöscht, damit alte Trainings ihren Namen behalten. */
export interface EigeneUebung {
  id: string // 'eig-…'
  name: string
  gruppe: string
  geraet?: string
  koerpergewicht: boolean
  schritte: string[]
  tipps: string[]
  erstellt: number
  geloescht?: boolean
}
