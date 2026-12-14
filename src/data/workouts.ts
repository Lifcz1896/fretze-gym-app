import { db } from './db'
import type { Art, Workout } from './types'

export async function ladeFavoriten(art: Art): Promise<Workout[]> {
  const liste = await db.workouts.where('art').equals(art).toArray()
  return liste.filter((w) => w.favorit).sort((a, b) => a.name.localeCompare(b.name, 'de-CH'))
}

export async function speichereWorkout(w: Workout): Promise<void> {
  await db.workouts.put(w)
}

export async function loescheWorkout(id: string): Promise<void> {
  await db.workouts.delete(id)
}
