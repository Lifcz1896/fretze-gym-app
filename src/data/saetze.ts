import { db, neueId } from './db'
import type { Satz, Session } from './types'

/** Sätze der letzten früheren Session mit dieser Übung, nach Satznummer sortiert. */
export async function letzteSaetze(uebungId: string, ausserSession?: string): Promise<Satz[]> {
  const neueste = await db.sets
    .where('[uebungId+zeitpunkt]')
    .between([uebungId, -Infinity], [uebungId, Infinity])
    .reverse()
    .filter((s) => s.sessionId !== ausserSession)
    .first()
  if (!neueste) return []
  const alle = await db.sets.where('sessionId').equals(neueste.sessionId).toArray()
  return alle.filter((s) => s.uebungId === uebungId).sort((a, b) => a.nummer - b.nummer)
}

/** Speichert einen Satz sofort. Die Session entsteht beim ersten Satz und ihr Ende rückt mit jedem Satz nach. */
export async function speichereSatz(session: Omit<Session, 'ende'>, satz: Omit<Satz, 'id' | 'sessionId' | 'zeitpunkt'>): Promise<Satz> {
  const s: Satz = { ...satz, id: neueId(), sessionId: session.id, zeitpunkt: Date.now() }
  await db.transaction('rw', db.sessions, db.sets, async () => {
    await db.sessions.put({ ...session, ende: s.zeitpunkt })
    await db.sets.add(s)
  })
  return s
}

/** Setzt das Ende der Session beim Abschliessen. */
export async function beendeSession(id: string, ende: number): Promise<void> {
  await db.sessions.update(id, { ende })
}

/** Ändert Gewicht und Wiederholungen eines gespeicherten Satzes. */
export async function aendereSatz(id: string, werte: Pick<Satz, 'gewichtKg' | 'wiederholungen'>): Promise<void> {
  await db.sets.update(id, werte)
}

export type Rekord = { uebungId: string; kg: number }

/** Grösster Sprung über das bisher beste Gewicht einer Übung in dieser Session (nur wenn es ein früheres gab). */
export async function neuerRekord(sessionId: string): Promise<Rekord | null> {
  const heute = await db.sets.where('sessionId').equals(sessionId).toArray()
  let bester: (Rekord & { plus: number }) | null = null
  for (const uebungId of new Set(heute.map((s) => s.uebungId))) {
    const kg = Math.max(...heute.filter((s) => s.uebungId === uebungId).map((s) => s.gewichtKg))
    const frueher = await db.sets.where('uebungId').equals(uebungId).filter((s) => s.sessionId !== sessionId).toArray()
    if (frueher.length === 0) continue
    const alt = Math.max(...frueher.map((s) => s.gewichtKg))
    if (kg > alt && (!bester || kg - alt > bester.plus)) bester = { uebungId, kg, plus: kg - alt }
  }
  return bester && { uebungId: bester.uebungId, kg: bester.kg }
}

/** Wie viele Trainings es insgesamt gibt (für die Rückseite der Medaille). */
export async function anzahlTrainings(): Promise<number> {
  return db.sessions.count()
}
