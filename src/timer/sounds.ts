// Signaltöne, direkt erzeugt mit der Web Audio API (keine Audiodateien).
import type { Ereignis } from './engine'

let ctx: AudioContext | null = null
let ausgang: AudioNode | null = null

// Alle Töne laufen über eine Verstärkung (etwa doppelt so laut) und einen Begrenzer, damit nichts verzerrt.
const VERSTAERKUNG = 2

function ausgangFuer(c: AudioContext): AudioNode {
  if (ausgang) return ausgang
  const laut = c.createGain()
  laut.gain.value = VERSTAERKUNG
  const begrenzer = c.createDynamicsCompressor()
  begrenzer.threshold.value = -3
  begrenzer.knee.value = 0
  begrenzer.ratio.value = 20
  begrenzer.attack.value = 0.002
  begrenzer.release.value = 0.1
  laut.connect(begrenzer).connect(c.destination)
  ausgang = laut
  return laut
}

/** Muss beim Tippen auf „Start“ aufgerufen werden (iOS verlangt eine Geste). */
export async function audioEntsperren(): Promise<void> {
  // Neuere iOS-Versionen: Töne auch bei eingeschaltetem Lautlos-Schalter
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
  if (session) {
    try {
      session.type = 'playback'
    } catch {
      /* nicht unterstützt */
    }
  }
  if (!ctx) ctx = new AudioContext()
  if (ctx.state !== 'running') await ctx.resume()
  // Ein unhörbarer Ton „weckt“ die Audio-Ausgabe auf iOS
  const b = ctx.createBuffer(1, 1, 22050)
  const src = ctx.createBufferSource()
  src.buffer = b
  src.connect(ctx.destination)
  src.start()
}

function ton(
  freq: number,
  startIn: number,
  dauer: number,
  typ: OscillatorType = 'sine',
  bisFreq?: number,
  lautstaerke = 0.5,
  anschlag = 0.01,
) {
  if (!ctx) return
  const t0 = ctx.currentTime + startIn
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = typ
  osc.frequency.setValueAtTime(freq, t0)
  if (bisFreq) osc.frequency.exponentialRampToValueAtTime(bisFreq, t0 + dauer)
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(lautstaerke, t0 + anschlag)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dauer)
  osc.connect(gain).connect(ausgangFuer(ctx))
  osc.start(t0)
  osc.stop(t0 + dauer + 0.02)
}

/** Marimba-Klang: weicher Grundton, heller 4-facher Oberton, kurzer Anschlag. */
function marimba(freq: number, startIn: number, dauer: number, lautstaerke = 0.45) {
  ton(freq, startIn, dauer, 'sine', undefined, lautstaerke, 0.004)
  ton(freq * 4, startIn, dauer * 0.25, 'sine', undefined, lautstaerke * 0.35, 0.002)
  ton(freq * 10, startIn, dauer * 0.08, 'sine', undefined, lautstaerke * 0.12, 0.001)
}

const KLAENGE: Record<Ereignis, () => void> = {
  // zwei kurze, mittlere Töne
  halbzeit: () => {
    ton(660, 0, 0.12, 'sine')
    ton(660, 0.2, 0.12, 'sine')
  },
  // ein kurzer, hoher Piepser (kommt 3× hintereinander)
  letzte3: () => ton(1320, 0, 0.09, 'square', undefined, 0.25),
  // drei aufsteigende Töne
  rundenbeginn: () => {
    ton(523, 0, 0.14, 'triangle')
    ton(659, 0.15, 0.14, 'triangle')
    ton(784, 0.3, 0.3, 'triangle')
  },
  // fröhliche Marimba: E, G, C, E aufsteigend, der letzte klingt aus
  rundenende: () => {
    marimba(659, 0, 0.35)
    marimba(784, 0.11, 0.35)
    marimba(1047, 0.22, 0.35)
    marimba(1319, 0.33, 1.2)
  },
}

export function spiele(e: Ereignis): void {
  if (ctx?.state === 'suspended') void ctx.resume()
  KLAENGE[e]()
}
