// Hält den Bildschirm an, solange der Timer läuft (Screen Wake Lock API).

export const wakeLockVerfuegbar = typeof navigator !== 'undefined' && 'wakeLock' in navigator

let sentinel: WakeLockSentinel | null = null
let aktiv = false

async function anfordern(): Promise<boolean> {
  if (!wakeLockVerfuegbar) return false
  try {
    sentinel = await navigator.wakeLock.request('screen')
    return true
  } catch {
    return false
  }
}

// iOS gibt den Wake Lock frei, wenn die App in den Hintergrund geht: zurück → neu anfordern
function beiSichtbarkeit() {
  if (aktiv && document.visibilityState === 'visible') void anfordern()
}

/** Gibt zurück, ob der Bildschirm tatsächlich anbleibt. */
export async function bildschirmAnlassen(): Promise<boolean> {
  aktiv = true
  document.addEventListener('visibilitychange', beiSichtbarkeit)
  return anfordern()
}

export async function bildschirmFreigeben(): Promise<void> {
  aktiv = false
  document.removeEventListener('visibilitychange', beiSichtbarkeit)
  await sentinel?.release().catch(() => {})
  sentinel = null
}
