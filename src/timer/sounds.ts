// Signaltöne, direkt erzeugt mit der Web Audio API (keine Audiodateien).
import type { Ereignis } from './engine'

let ctx: AudioContext | null = null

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

function ton(freq: number, startIn: number, dauer: number, typ: OscillatorType = 'sine', bisFreq?: number, lautstaerke = 0.5) {
  if (!ctx) return
  const t0 = ctx.currentTime + startIn
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = typ
  osc.frequency.setValueAtTime(freq, t0)
  if (bisFreq) osc.frequency.exponentialRampToValueAtTime(bisFreq, t0 + dauer)
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(lautstaerke, t0 + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dauer)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t0)
  osc.stop(t0 + dauer + 0.02)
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
  // ein langer, fallender Ton
  rundenende: () => ton(784, 0, 0.8, 'sawtooth', 330, 0.3),
}

export function spiele(e: Ereignis): void {
  if (ctx?.state === 'suspended') void ctx.resume()
  KLAENGE[e]()
}
