import { db } from './db'
import { tagKey } from './kalender'
import type { Koerpergewicht } from './types'

/** Alle Einträge, chronologisch. */
export async function ladeGewicht(): Promise<Koerpergewicht[]> {
  return db.gewicht.orderBy('datum').toArray()
}

/** Trägt das Gewicht für heute ein. Ein zweiter Eintrag am gleichen Tag ersetzt den ersten. */
export async function trageGewichtEin(kg: number): Promise<void> {
  await db.gewicht.put({ datum: tagKey(Date.now()), kg, zeitpunkt: Date.now() })
}
