import { db } from './db'
import { tagKey } from './kalender'

const SCHLUESSEL = 'fretze.backup.v1' // Zeitpunkt des letzten Exports (nur auf diesem Gerät)
const TABELLEN = ['workouts', 'sessions', 'sets', 'gewicht', 'eigeneUebungen'] as const

export const BACKUP_TAGE = 30

export function letztesBackup(): number | null {
  const w = Number(localStorage.getItem(SCHLUESSEL))
  return Number.isFinite(w) && w > 0 ? w : null
}

/** true, wenn das letzte Backup (oder seit Profil-Erstellung) älter als 30 Tage ist. */
export function backupFaellig(profilErstellt: number): boolean {
  const seit = letztesBackup() ?? profilErstellt
  return Date.now() - seit > BACKUP_TAGE * 86400000
}

/** Alle Daten als JSON-Datei. */
export async function backupDatei(): Promise<File> {
  const [profil, workouts, sessions, sets, gewicht, eigeneUebungen] = await Promise.all([
    db.profil.toArray(),
    db.workouts.toArray(),
    db.sessions.toArray(),
    db.sets.toArray(),
    db.gewicht.toArray(),
    db.eigeneUebungen.toArray(),
  ])
  const daten = { app: 'fretze-gym', version: 3, exportiertAm: Date.now(), profil, workouts, sessions, sets, gewicht, eigeneUebungen }
  const name = (profil[0]?.name ?? 'profil').toLowerCase().replace(/[^a-z0-9äöü]+/g, '-')
  return new File([JSON.stringify(daten)], `fretze-gym-${name}-${tagKey(Date.now())}.json`, { type: 'application/json' })
}

/** Teilt die Datei (iPhone: „In Dateien sichern“) oder lädt sie herunter. Gibt false zurück, wenn abgebrochen. */
export async function exportieren(): Promise<boolean> {
  const datei = await backupDatei()
  try {
    if (navigator.canShare?.({ files: [datei] })) {
      await navigator.share({ files: [datei], title: 'Fretze Gym Backup' })
    } else {
      const url = URL.createObjectURL(datei)
      const a = document.createElement('a')
      a.href = url
      a.download = datei.name
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return false
    throw e
  }
  localStorage.setItem(SCHLUESSEL, String(Date.now()))
  return true
}

export type ImportErgebnis = { trainings: number; saetze: number; favoriten: number; gewicht: number }

/** Ergänzt fehlende Einträge aus einer Backup-Datei. Bestehendes wird nie überschrieben. */
export async function importieren(datei: File): Promise<ImportErgebnis> {
  let daten: Record<string, unknown>
  try {
    daten = JSON.parse(await datei.text())
  } catch {
    throw new Error('Die Datei ist kein gültiges Backup.')
  }
  if (daten?.app !== 'fretze-gym') throw new Error('Die Datei ist kein Fretze-Gym-Backup.')

  const neu: Record<(typeof TABELLEN)[number], number> = { workouts: 0, sessions: 0, sets: 0, gewicht: 0, eigeneUebungen: 0 }
  await db.transaction('rw', [db.profil, db.workouts, db.sessions, db.sets, db.gewicht, db.eigeneUebungen], async () => {
    // Profil nur übernehmen, wenn auf diesem Gerät noch keines existiert
    const profil = Array.isArray(daten.profil) ? daten.profil[0] : undefined
    if (profil && (await db.profil.count()) === 0) await db.profil.add(profil)
    for (const t of TABELLEN) {
      const liste = Array.isArray(daten[t]) ? (daten[t] as Record<string, unknown>[]) : []
      const tabelle = db.table(t)
      const schluessel = tabelle.schema.primKey.keyPath as string
      const vorhanden = new Set((await tabelle.toCollection().primaryKeys()).map(String))
      const fehlend = liste.filter((x) => x && x[schluessel] !== undefined && !vorhanden.has(String(x[schluessel])))
      await tabelle.bulkAdd(fehlend)
      neu[t] = fehlend.length
    }
  })
  return { trainings: neu.sessions, saetze: neu.sets, favoriten: neu.workouts, gewicht: neu.gewicht }
}
