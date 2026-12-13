// Timer-Engine: EINE Logik für eigenständigen Timer, Interval und Mobility.
// Der Ablauf wird im Voraus berechnet. Der aktuelle Stand ergibt sich nur aus
// der vergangenen Zeit (Zeitstempel), nie aus gezählten Ticks.

export type Phase = 'countdown' | 'belastung' | 'pause' | 'rundenpause'

export interface TimerKonfig {
  belastung: number // Sekunden
  pause: number
  rundenpause: number
  runden: number
  uebungen: number // Übungen pro Runde
  countdown?: number // Standard 10
}

export interface Abschnitt {
  phase: Phase
  startMs: number // ab Beginn des Ablaufs
  dauerMs: number
  runde: number // 1-basiert, 0 beim Countdown
  uebung: number // 1-basiert, 0 beim Countdown
}

export type Ereignis = 'halbzeit' | 'letzte3' | 'rundenbeginn' | 'rundenende'

export interface Stand {
  fertig: boolean
  index: number
  abschnitt: Abschnitt | null
  naechster: Abschnitt | null
  restMs: number
  fortschritt: number // 0..1 innerhalb des Abschnitts
  gesamtMs: number
}

const s = (sek: number) => Math.max(0, Math.round(sek * 1000))

/** Berechnet den ganzen Ablauf. Nach der letzten Übung einer Runde folgt die
 *  Rundenpause statt der Pause; nach der allerletzten Übung ist Schluss. */
export function planen(k: TimerKonfig): Abschnitt[] {
  const plan: Abschnitt[] = []
  let t = 0
  const add = (phase: Phase, dauerMs: number, runde: number, uebung: number) => {
    if (dauerMs <= 0) return
    plan.push({ phase, startMs: t, dauerMs, runde, uebung })
    t += dauerMs
  }
  add('countdown', s(k.countdown ?? 10), 0, 0)
  for (let r = 1; r <= k.runden; r++) {
    for (let u = 1; u <= k.uebungen; u++) {
      add('belastung', s(k.belastung), r, u)
      const letzteUebung = u === k.uebungen
      if (!letzteUebung) add('pause', s(k.pause), r, u)
      else if (r < k.runden) add('rundenpause', s(k.rundenpause), r, u)
    }
  }
  return plan
}

export function gesamtMs(plan: Abschnitt[]): number {
  const l = plan[plan.length - 1]
  return l ? l.startMs + l.dauerMs : 0
}

/** Stand zu einem Zeitpunkt (ms seit Beginn). */
export function stand(plan: Abschnitt[], ms: number): Stand {
  const total = gesamtMs(plan)
  if (ms >= total || plan.length === 0) {
    return { fertig: true, index: plan.length, abschnitt: null, naechster: null, restMs: 0, fortschritt: 1, gesamtMs: total }
  }
  let i = 0
  while (i < plan.length - 1 && ms >= plan[i + 1].startMs) i++
  const a = plan[i]
  const drin = Math.max(0, ms - a.startMs)
  return {
    fertig: false,
    index: i,
    abschnitt: a,
    naechster: plan[i + 1] ?? null,
    restMs: a.dauerMs - drin,
    fortschritt: drin / a.dauerMs,
    gesamtMs: total,
  }
}

interface Zeitpunkt {
  ms: number
  ereignis: Ereignis
}

/** Alle Ton-Zeitpunkte des Ablaufs. */
export function zeitpunkte(plan: Abschnitt[]): Zeitpunkt[] {
  const z: Zeitpunkt[] = []
  plan.forEach((a, i) => {
    const ende = a.startMs + a.dauerMs
    if (a.phase === 'belastung' || a.phase === 'countdown') {
      // letzte 3 Sekunden: bei 3, 2 und 1 verbleibenden Sekunden
      for (const sek of [3, 2, 1]) if (a.dauerMs > sek * 1000) z.push({ ms: ende - sek * 1000, ereignis: 'letzte3' })
    }
    if (a.phase === 'belastung') {
      if (a.dauerMs >= 8000) z.push({ ms: a.startMs + a.dauerMs / 2, ereignis: 'halbzeit' })
      if (a.uebung === 1) z.push({ ms: a.startMs, ereignis: 'rundenbeginn' })
      const naechsteBelastung = plan.slice(i + 1).find((b) => b.phase === 'belastung')
      if (!naechsteBelastung || naechsteBelastung.runde !== a.runde) z.push({ ms: ende, ereignis: 'rundenende' })
    }
  })
  return z.sort((x, y) => x.ms - y.ms)
}

/** Ereignisse, die seit dem letzten Aufruf fällig wurden. Liegt ein grosser
 *  Sprung dazwischen (App war im Hintergrund), werden keine Töne nachgeholt. */
export function faelligeEreignisse(z: Zeitpunkt[], vorherMs: number, jetztMs: number, maxSprungMs = 1500): Ereignis[] {
  if (jetztMs <= vorherMs || jetztMs - vorherMs > maxSprungMs) return []
  return z.filter((p) => p.ms > vorherMs && p.ms <= jetztMs).map((p) => p.ereignis)
}

/** Laufende Uhr mit Pause. `jetzt` wird von aussen gegeben (Date.now()),
 *  damit die Zeit auch nach dem Hintergrund stimmt. */
export class Uhr {
  private startMs: number | null = null
  private pausiertSeit: number | null = null
  private pausiertTotal = 0

  start(jetzt: number) {
    this.startMs = jetzt
    this.pausiertSeit = null
    this.pausiertTotal = 0
  }
  pausieren(jetzt: number) {
    if (this.startMs !== null && this.pausiertSeit === null) this.pausiertSeit = jetzt
  }
  fortsetzen(jetzt: number) {
    if (this.pausiertSeit !== null) {
      this.pausiertTotal += jetzt - this.pausiertSeit
      this.pausiertSeit = null
    }
  }
  get pausiert() {
    return this.pausiertSeit !== null
  }
  vergangen(jetzt: number): number {
    if (this.startMs === null) return 0
    const bis = this.pausiertSeit ?? jetzt
    return bis - this.startMs - this.pausiertTotal
  }
}
