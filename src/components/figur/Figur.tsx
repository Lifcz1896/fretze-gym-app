import { useEffect, useState } from 'react'
import { ANIMATIONEN } from './animationen'
import { bilder, type P, type Skelett, type Teil } from './rig'

const punkte = (ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
const entlang = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

/** Haar als Kappe über Hinterkopf und Scheitel; richtet sich nach der Kopfneigung. */
function haar(s: Skelett): P[] {
  const schulter = s.rumpf[2]
  const c = s.kopf
  const d = Math.hypot(c[0] - schulter[0], c[1] - schulter[1]) || 1
  const u: P = [(c[0] - schulter[0]) / d, (c[1] - schulter[1]) / d] // Richtung Scheitel
  const f: P = [-u[1], u[0]] // Blickrichtung
  const auf = (w: number, r: number): P => {
    const g = (w * Math.PI) / 180
    return [c[0] + r * (Math.cos(g) * f[0] + Math.sin(g) * u[0]), c[1] + r * (Math.cos(g) * f[1] + Math.sin(g) * u[1])]
  }
  const bogen = [40, 70, 100, 130, 160, 190, 220].map((w) => auf(w, 6.8))
  return [...bogen, auf(230, 3), [c[0] - f[0] * 0.5 + u[0] * 2, c[1] - f[1] * 0.5 + u[1] * 2], auf(40, 4)]
}

const BUND = 6.25 // halbe Rumpfbreite

/** Hosenbund: gerade Taille, Hüfte unten rund (Kreis), gleich breit wie der Rumpf. */
function bund(s: Skelett): P[] {
  const [h, m] = s.rumpf
  const taille = entlang(h, m, 0.5)
  const d = Math.hypot(m[0] - h[0], m[1] - h[1]) || 1
  const n: P = [(-(m[1] - h[1]) / d) * BUND, ((m[0] - h[0]) / d) * BUND]
  return [
    [h[0] + n[0], h[1] + n[1]],
    [taille[0] + n[0], taille[1] + n[1]],
    [taille[0] - n[0], taille[1] - n[1]],
    [h[0] - n[0], h[1] - n[1]],
  ]
}

function useWenigBewegung() {
  const [wenig, setWenig] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    const f = () => setWenig(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return wenig
}

export function hatFigur(id: string): boolean {
  return id in ANIMATIONEN
}

/** Kurzanimation einer Übung: flache, gefüllte Figur zwischen Start- und Endposition (SVG, offline). */
export function Figur({ id, klein = false }: { id: string; klein?: boolean }) {
  const wenig = useWenigBewegung()
  const a = ANIMATIONEN[id]
  if (!a) return null
  const frames = bilder(a.posen[0], a.posen[1], a.halten ? 6 : 10)
  const dauer = `${a.dauer ?? 2.4}s`
  const laeuft = !wenig && !klein

  // Ein Attribut über alle Bilder animieren (oder nur das erste Bild zeigen)
  const anim = (name: string, werte: string[]) =>
    laeuft ? <animate attributeName={name} values={werte.join(';')} dur={dauer} repeatCount="indefinite" /> : null
  const linie = (wahl: (s: Skelett) => P[], klasse: string) => (
    <polyline className={klasse} points={punkte(wahl(frames[0]))}>
      {anim('points', frames.map((f) => punkte(wahl(f))))}
    </polyline>
  )

  const bein = (i: 0 | 1) => {
    const fern = i === 1 ? ' figur--fern' : ''
    return (
      <g className={fern}>
        {linie((s) => s.beine[i].slice(0, 3), 'figur__haut figur__bein')}
        {linie((s) => s.beine[i].slice(2, 4), 'figur__schuh')}
        {linie((s) => [s.beine[i][0], entlang(s.beine[i][0], s.beine[i][1], 0.6)], 'figur__hose figur__oberschenkel')}
      </g>
    )
  }
  const arm = (i: 0 | 1) => (
    <g className={i === 1 ? 'figur--fern' : ''}>
      {linie((s) => s.arme[i], 'figur__haut figur__arm')}
      {linie((s) => [s.arme[i][0], entlang(s.arme[i][0], s.arme[i][1], 0.45)], 'figur__shirt figur__aermel')}
    </g>
  )
  const hand = (s: Skelett) => s.arme[0][2]

  return (
    <svg className={klein ? 'figur figur--klein' : 'figur'} viewBox="0 0 120 100" role="img" aria-label="Bewegungsablauf">
      {a.geraete?.matte && <rect className="figur__matte" x={6} y={92.5} width={108} height={4} rx={2} />}
      {a.geraete?.reck !== undefined && <line className="figur__geraet" x1={30} x2={100} y1={a.geraete.reck} y2={a.geraete.reck} />}
      {a.geraete?.bank && <rect className="figur__bank" x={a.geraete.bank[0]} y={a.geraete.bank[1]} width={a.geraete.bank[2]} height={a.geraete.bank[3]} />}
      {bein(1)}
      {arm(1)}
      {linie((s) => [s.rumpf[0], s.rumpf[1], entlang(s.rumpf[1], s.rumpf[2], 0.75)], 'figur__shirt figur__rumpf')}
      <polygon className="figur__bund" points={punkte(bund(frames[0]))}>
        {anim('points', frames.map((f) => punkte(bund(f))))}
      </polygon>
      <circle className="figur__bund" r={BUND} cx={frames[0].rumpf[0][0]} cy={frames[0].rumpf[0][1]}>
        {anim('cx', frames.map((f) => f.rumpf[0][0].toFixed(1)))}
        {anim('cy', frames.map((f) => f.rumpf[0][1].toFixed(1)))}
      </circle>
      <circle className="figur__haut" r={6} cx={frames[0].kopf[0]} cy={frames[0].kopf[1]}>
        {anim('cx', frames.map((f) => f.kopf[0].toFixed(1)))}
        {anim('cy', frames.map((f) => f.kopf[1].toFixed(1)))}
      </circle>
      <polygon className="figur__haar" points={punkte(haar(frames[0]))}>
        {anim('points', frames.map((f) => punkte(haar(f))))}
      </polygon>
      {bein(0)}
      {arm(0)}
      {a.inHand && (
        <g transform={`translate(${hand(frames[0])[0].toFixed(1)} ${hand(frames[0])[1].toFixed(1)})`}>
          {laeuft && (
            <animateTransform
              attributeName="transform"
              type="translate"
              values={frames.map((f) => `${hand(f)[0].toFixed(1)} ${hand(f)[1].toFixed(1)}`).join(';')}
              dur={dauer}
              repeatCount="indefinite"
            />
          )}
          <GeraetInHand teil={a.inHand} />
        </g>
      )}
    </svg>
  )
}

function GeraetInHand({ teil }: { teil: Teil }) {
  if (teil === 'kettlebell')
    return (
      <>
        <path className="figur__griff" d="M-3.5 1 Q0 -3.5 3.5 1" />
        <circle className="figur__gewicht" cx={0} cy={6} r={5.5} />
      </>
    )
  if (teil === 'kurzhantel') return <rect className="figur__gewicht" x={-5} y={-2} width={10} height={4} rx={1} />
  return <line className="figur__geraet" x1={-8} x2={8} y1={0} y2={0} />
}
