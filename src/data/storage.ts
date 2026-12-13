// Bittet den Browser, die lokalen Daten dauerhaft zu behalten
// (iOS/Safari soll sie nicht bei Speichermangel löschen).
export async function requestPersistentStorage(): Promise<boolean> {
  if (!navigator.storage?.persist) return false
  if (await navigator.storage.persisted()) return true
  return navigator.storage.persist()
}
