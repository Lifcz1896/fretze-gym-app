import type { Art } from '../types'
import { CLASSIC } from './classic'
import { DETAILS } from './details'
import { ERWEITERUNG } from './erweiterung'
import { INTERVAL } from './interval'
import { MOBILITY } from './mobility'
import type { Uebung } from './types'
import { eigeneImSpeicher } from '../eigeneUebungen'
import type { EigeneUebung } from '../types'

export type { Uebung }
export { MUSKELGRUPPEN } from './classic'

const ALLE: Uebung[] = [...[...INTERVAL, ...MOBILITY].map((u) => ({ ...DETAILS[u.name], ...u })), ...CLASSIC, ...ERWEITERUNG]
const NACH_ID = new Map(ALLE.map((u) => [u.id, u]))

export function katalog(art: Art): Uebung[] {
  return ALLE.filter((u) => u.art === art)
}

/** Ganzer Katalog für die Auswahl: Übungen des gewählten Modus zuerst, danach alle anderen. */
export function katalogFuer(art: Art): Uebung[] {
  return [...katalog(art), ...ALLE.filter((u) => u.art !== art)]
}

/** Zusatzfilter neben den Muskelgruppen. */
export const ZUSATZFILTER = ['Kettlebell', 'Bodyweight', 'Mobility'] as const

/** Passt eine Übung zum gewählten Filter (Muskelgruppe oder Zusatzfilter)? */
export function passtZuFilter(u: Uebung, filter: string): boolean {
  if (filter === 'Alle') return true
  if (filter === 'Mobility') return u.art === 'mobility'
  if (filter === 'Kettlebell') return /kettlebell/i.test(u.geraet ?? '') || /kettlebell/i.test(u.name)
  if (filter === 'Bodyweight') {
    if (u.art === 'mobility') return false
    if (u.art === 'classic') return !!u.koerpergewicht
    return /körpergewicht|matte/i.test(u.geraet ?? 'Körpergewicht')
  }
  return u.gruppe === filter
}

/** Eigene Übung im Format des Katalogs (Classic, damit Gewicht und Wiederholungen erfasst werden). */
export function alsUebung(e: EigeneUebung): Uebung {
  return { id: e.id, name: e.name, art: 'classic', gruppe: e.gruppe, geraet: e.geraet || undefined, koerpergewicht: e.koerpergewicht, platzhalter: false, schritte: e.schritte, tipps: e.tipps, eigene: true }
}

export function uebung(id: string): Uebung | undefined {
  const k = NACH_ID.get(id)
  if (k) return k
  const e = eigeneImSpeicher().find((x) => x.id === id)
  return e && alsUebung(e)
}

/** Übungen nach Gruppe, in der Reihenfolge des Katalogs. */
export function nachGruppe(liste: Uebung[]): [string, Uebung[]][] {
  const m = new Map<string, Uebung[]>()
  for (const u of liste) m.set(u.gruppe, [...(m.get(u.gruppe) ?? []), u])
  return [...m]
}
export { PROGRAMME, type Programm } from './programme'
