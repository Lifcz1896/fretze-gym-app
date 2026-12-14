import { db } from './db'
import type { Session } from './types'

export type LetztesTraining = {
  session: Session
  saetze: number
  bewegtKg: number
}

export type Uebersicht = {
  trainings: number
  bewegtKg: number
  letztes?: LetztesTraining
}

const bewegt = (liste: { gewichtKg: number; wiederholungen: number }[]) =>
  liste.reduce((s, x) => s + x.gewichtKg * x.wiederholungen, 0)

/** Kennzahlen fürs Profil: Anzahl Trainings, bewegtes Gewicht total, letztes Training. */
export async function ladeUebersicht(): Promise<Uebersicht> {
  const [trainings, alleSaetze, neueste] = await Promise.all([
    db.sessions.count(),
    db.sets.toArray(),
    db.sessions.orderBy('start').last(),
  ])
  if (!neueste) return { trainings, bewegtKg: bewegt(alleSaetze) }
  const saetze = alleSaetze.filter((s) => s.sessionId === neueste.id)
  return {
    trainings,
    bewegtKg: bewegt(alleSaetze),
    letztes: { session: neueste, saetze: saetze.length, bewegtKg: bewegt(saetze) },
  }
}
