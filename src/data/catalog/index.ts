import type { Art } from '../types'
import { CLASSIC } from './classic'
import { DETAILS } from './details'
import { INTERVAL } from './interval'
import { MOBILITY } from './mobility'
import type { Uebung } from './types'

export type { Uebung }
export { MUSKELGRUPPEN } from './classic'

const ALLE: Uebung[] = [...[...INTERVAL, ...MOBILITY].map((u) => ({ ...DETAILS[u.name], ...u })), ...CLASSIC]
const NACH_ID = new Map(ALLE.map((u) => [u.id, u]))

export function katalog(art: Art): Uebung[] {
  return ALLE.filter((u) => u.art === art)
}

export function uebung(id: string): Uebung | undefined {
  return NACH_ID.get(id)
}

/** Übungen nach Gruppe, in der Reihenfolge des Katalogs. */
export function nachGruppe(liste: Uebung[]): [string, Uebung[]][] {
  const m = new Map<string, Uebung[]>()
  for (const u of liste) m.set(u.gruppe, [...(m.get(u.gruppe) ?? []), u])
  return [...m]
}
export { PROGRAMME, type Programm } from './programme'
