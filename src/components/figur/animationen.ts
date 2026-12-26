import type { Animation } from './rig'
import { CLASSIC_ANIM, CLASSIC_GLEICH } from './classic'
import { ERWEITERUNG_ANIM } from './erweiterung'
import { INTERVAL_ANIM, INTERVAL_GLEICH } from './interval'
import { MOBILITY_ANIM, MOBILITY_GLEICH } from './mobility'

const GLEICH: Record<string, string> = { ...CLASSIC_GLEICH, ...INTERVAL_GLEICH, ...MOBILITY_GLEICH }

const EIGENE: Record<string, Animation> = { ...CLASSIC_ANIM, ...INTERVAL_ANIM, ...MOBILITY_ANIM, ...ERWEITERUNG_ANIM }

/** Alle Kurzanimationen nach Übungs-ID. Gleiche Bewegungen teilen sich eine Animation. */
export const ANIMATIONEN: Record<string, Animation> = {
  ...EIGENE,
  ...Object.fromEntries(Object.entries(GLEICH).map(([id, quelle]) => [id, EIGENE[quelle]])),
}
