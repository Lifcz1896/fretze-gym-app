import { liveQuery } from 'dexie'
import { db } from './db'
import type { EigeneUebung } from './types'

/** Eigene Übungen im Speicher, damit der Katalog sie ohne Warten findet. */
let cache: EigeneUebung[] = []

export function eigeneImSpeicher(): EigeneUebung[] {
  return cache
}

/** Einmal beim Start laden und danach bei jeder Änderung nachführen. */
export async function eigeneLaden(): Promise<void> {
  cache = await db.eigeneUebungen.toArray()
  liveQuery(() => db.eigeneUebungen.toArray()).subscribe({ next: (l) => (cache = l) })
}

export type EigeneEingabe = Pick<EigeneUebung, 'name' | 'gruppe' | 'geraet' | 'koerpergewicht' | 'schritte' | 'tipps'>

export async function eigeneSpeichern(eingabe: EigeneEingabe, id?: string): Promise<string> {
  if (id) {
    await db.eigeneUebungen.update(id, eingabe)
    return id
  }
  const neu: EigeneUebung = { ...eingabe, id: `eig-${crypto.randomUUID()}`, erstellt: Date.now() }
  await db.eigeneUebungen.add(neu)
  return neu.id
}

/** Ausblenden statt löschen: alte Trainings zeigen weiterhin den Namen. */
export async function eigeneLoeschen(id: string): Promise<void> {
  await db.eigeneUebungen.update(id, { geloescht: true })
}
