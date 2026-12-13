import { liveQuery } from 'dexie'
import { useEffect, useState } from 'react'

/** Liest Daten aus der Datenbank und aktualisiert automatisch bei Änderungen.
 *  Ergebnis ist `undefined`, solange noch geladen wird. */
export function useLive<T>(abfrage: () => Promise<T>, deps: unknown[] = []): T | undefined {
  const [wert, setWert] = useState<T>()
  useEffect(() => {
    const sub = liveQuery(abfrage).subscribe({ next: setWert, error: (e) => console.error(e) })
    return () => sub.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return wert
}
