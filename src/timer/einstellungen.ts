import type { TimerKonfig } from './engine'

export type Einstellungen = Required<Omit<TimerKonfig, 'countdown'>>

export const STANDARD: Einstellungen = { belastung: 40, pause: 20, uebungen: 8, runden: 3, rundenpause: 60 }

// Komfort: letzte Einstellungen im Browser-Speicher (nicht im Datenmodell).
const KEY = 'fretze.timer.v1'

export function ladeEinstellungen(): Einstellungen {
  try {
    const roh = localStorage.getItem(KEY)
    if (roh) return { ...STANDARD, ...JSON.parse(roh) }
  } catch {
    /* ignorieren */
  }
  return STANDARD
}

export function speichereEinstellungen(e: Einstellungen): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(e))
  } catch {
    /* ignorieren */
  }
}
