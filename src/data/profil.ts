import { db } from './db'
import type { Darstellung, Profil } from './types'

export async function ladeProfil(): Promise<Profil | null> {
  return (await db.profil.get('ich')) ?? null
}

export async function erstelleProfil(name: string): Promise<void> {
  await db.profil.put({ id: 'ich', name: name.trim(), darstellung: 'hell', erstelltAm: Date.now() })
}

export async function setzeDarstellung(darstellung: Darstellung): Promise<void> {
  await db.profil.update('ich', { darstellung })
}
