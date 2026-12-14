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

/** Montag 0:00 der Woche, in der `ms` liegt. */
export function wochenStart(ms: number): number {
  const d = new Date(ms)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return d.getTime()
}

/** ISO-Kalenderwoche. */
export function kalenderwoche(ms: number): number {
  const d = new Date(ms)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7))
  const w1 = new Date(d.getFullYear(), 0, 4)
  return 1 + Math.round(((d.getTime() - w1.getTime()) / 86400000 - 3 + ((w1.getDay() + 6) % 7)) / 7)
}

export type Wochen = { wochen: { start: number; trainings: number }[]; serie: number }

/** Trainings pro Woche (die letzten `anzahl` Wochen) und die Serie:
 *  Wochen in Folge mit mindestens einem Training (die laufende Woche bricht sie nicht). */
export async function ladeWochen(anzahl = 8): Promise<Wochen> {
  const starts = (await db.sessions.orderBy('start').keys()) as number[]
  const proWoche = new Map<number, number>()
  for (const s of starts) {
    const w = wochenStart(s)
    proWoche.set(w, (proWoche.get(w) ?? 0) + 1)
  }
  const diese = wochenStart(Date.now())
  const woche = (i: number) => {
    const d = new Date(diese)
    d.setDate(d.getDate() - 7 * i)
    return d.getTime()
  }
  const wochen = Array.from({ length: anzahl }, (_, i) => {
    const start = woche(anzahl - 1 - i)
    return { start, trainings: proWoche.get(start) ?? 0 }
  })
  let serie = 0
  let i = proWoche.has(diese) ? 0 : 1
  while (proWoche.has(woche(i))) {
    serie++
    i++
  }
  return { wochen, serie }
}

/** Classic-Übungen, die schon trainiert wurden (Id), die zuletzt trainierte zuerst. */
export async function trainierteUebungen(): Promise<string[]> {
  const saetze = (await db.sets.toArray()).sort((a, b) => b.zeitpunkt - a.zeitpunkt)
  return [...new Set(saetze.map((s) => s.uebungId))]
}

/** Bestes Gewicht pro Training für eine Übung, chronologisch. */
export async function kraftverlauf(uebungId: string): Promise<{ zeit: number; kg: number; wdh: number }[]> {
  const saetze = await db.sets.where('uebungId').equals(uebungId).toArray()
  const proSession = new Map<string, { zeit: number; kg: number; wdh: number }>()
  for (const s of saetze) {
    const alt = proSession.get(s.sessionId)
    const besser = !alt || s.gewichtKg > alt.kg || (s.gewichtKg === alt.kg && s.wiederholungen > alt.wdh)
    const zeit = Math.min(alt?.zeit ?? Infinity, s.zeitpunkt)
    proSession.set(s.sessionId, besser ? { zeit, kg: s.gewichtKg, wdh: s.wiederholungen } : { ...alt, zeit })
  }
  return [...proSession.values()].sort((a, b) => a.zeit - b.zeit)
}

export type Woche = { tage: { datum: number; trainiert: boolean; heute: boolean }[]; trainings: number }

/** Die laufende Woche (Mo bis So): an welchen Tagen trainiert wurde. */
export async function ladeWoche(): Promise<Woche> {
  const start = wochenStart(Date.now())
  const ende = new Date(start)
  ende.setDate(ende.getDate() + 7)
  const sessions = await db.sessions.where('start').between(start, ende.getTime(), true, false).toArray()
  const heute = new Date().toDateString()
  const tage = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(d.getDate() + i)
    const key = d.toDateString()
    return {
      datum: d.getTime(),
      trainiert: sessions.some((s) => new Date(s.start).toDateString() === key),
      heute: key === heute,
    }
  })
  return { tage, trainings: sessions.length }
}

/** Letztes Training pro gespeichertem Workout (Workout-Id → Startzeit). */
export async function zuletztProWorkout(): Promise<Map<string, number>> {
  const map = new Map<string, number>()
  await db.sessions.each((s) => {
    if (s.workoutId && s.start > (map.get(s.workoutId) ?? 0)) map.set(s.workoutId, s.start)
  })
  return map
}

/** „heute“, „gestern“, „Do.“ (diese Woche) oder „vor 2 Wochen“. */
export function zuletztText(ms: number, jetzt = Date.now()): string {
  const tag = (x: number) => {
    const d = new Date(x)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
  }
  const tage = Math.round((tag(jetzt) - tag(ms)) / 86400000)
  if (tage <= 0) return 'heute'
  if (tage === 1) return 'gestern'
  if (tage < 7) return new Date(ms).toLocaleDateString('de-CH', { weekday: 'short' }).replace(/\.?$/, '.')
  const wochen = Math.floor(tage / 7)
  return wochen === 1 ? 'vor 1 Woche' : `vor ${wochen} Wochen`
}
