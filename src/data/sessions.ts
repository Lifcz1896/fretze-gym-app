import { db, neueId } from './db'
import type { Art, Session, TimerEinstellung } from './types'

export async function speichereSession(daten: {
  art: Art
  start: number
  ende: number
  timer?: TimerEinstellung
  uebungIds?: string[]
  workoutId?: string
}): Promise<void> {
  const s: Session = { id: neueId(), uebungIds: [], ...daten }
  await db.sessions.add(s)
}
