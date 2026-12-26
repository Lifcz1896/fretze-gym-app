import Dexie, { type EntityTable } from 'dexie'
import type { EigeneUebung, Koerpergewicht, Profil, Satz, Session, Workout } from './types'

// Lokale Datenbank (IndexedDB) auf dem Gerät.
export const db = new Dexie('fretze-gym') as Dexie & {
  profil: EntityTable<Profil, 'id'>
  workouts: EntityTable<Workout, 'id'>
  sessions: EntityTable<Session, 'id'>
  sets: EntityTable<Satz, 'id'>
  gewicht: EntityTable<Koerpergewicht, 'datum'>
  eigeneUebungen: EntityTable<EigeneUebung, 'id'>
}

db.version(1).stores({
  profil: 'id',
  workouts: 'id, art',
  sessions: 'id, art, start, workoutId',
  // [uebungId+zeitpunkt]: schnell das letzte Gewicht einer Übung finden
  sets: 'id, sessionId, uebungId, [uebungId+zeitpunkt]',
})

// Version 2 (Phase 5d): Körpergewicht, ein Eintrag pro Tag. Bestehende Daten bleiben unverändert.
db.version(2).stores({
  gewicht: 'datum',
})

// Version 3 (E4): eigene Übungen. Bestehende Daten bleiben unverändert.
db.version(3).stores({
  eigeneUebungen: 'id',
})

export const neueId = () => crypto.randomUUID()
