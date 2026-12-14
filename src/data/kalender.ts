import { db } from './db'
import type { Satz, Session } from './types'

/** Tagesschlüssel in lokaler Zeit, z. B. „2026-12-14“. */
export function tagKey(ms: number | Date): string {
  const d = new Date(ms)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Alle Tage (Schlüssel) mit mindestens einem Training im angegebenen Monat. */
export async function trainingsTage(jahr: number, monat: number): Promise<Set<string>> {
  const von = new Date(jahr, monat, 1).getTime()
  const bis = new Date(jahr, monat + 1, 1).getTime()
  const liste = await db.sessions.where('start').between(von, bis, true, false).toArray()
  return new Set(liste.map((s) => tagKey(s.start)))
}

export type TagesTraining = { session: Session; saetze: Satz[] }

/** Trainings eines Tages mit ihren Sätzen, nach Startzeit sortiert. */
export async function trainingsAmTag(key: string): Promise<TagesTraining[]> {
  const [j, m, t] = key.split('-').map(Number)
  const von = new Date(j, m - 1, t).getTime()
  const bis = new Date(j, m - 1, t + 1).getTime()
  const liste = await db.sessions.where('start').between(von, bis, true, false).sortBy('start')
  return Promise.all(
    liste.map(async (session) => ({
      session,
      saetze: (await db.sets.where('sessionId').equals(session.id).toArray()).sort((a, b) => a.zeitpunkt - b.zeitpunkt),
    })),
  )
}
