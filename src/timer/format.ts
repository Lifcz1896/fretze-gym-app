/** Sekunden als m:ss, z. B. 75 → „1:15“. */
export function mmss(sekunden: number): string {
  const s = Math.max(0, Math.round(sekunden))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
