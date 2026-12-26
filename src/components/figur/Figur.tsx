import { useEffect, useState, type ReactNode } from 'react'
import { ANIMATIONEN } from './animationen'
import { bilder, type Form, type P, type Skelett, type Teil } from './rig'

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

/** Quadratischer Ausschnitt um die Figur (für das kleine Standbild). */
function ausschnitt(s: Skelett): string {
  const ps = [...s.rumpf, ...s.beine[0], ...s.beine[1], ...s.arme[0], ...s.arme[1], s.kopf]
  const xs = ps.map((p) => p[0])
  const ys = [...ps.map((p) => p[1]), s.kopf[1] - 7]
  const seite = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) + 16
  const mx = (Math.max(...xs) + Math.min(...xs)) / 2
  const my = (Math.max(...ys) + Math.min(...ys)) / 2
  return [mx - seite / 2, my - seite / 2, seite, seite].map((v) => v.toFixed(1)).join(' ')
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
  const alle = bilder(a.posen, a.halten ? 6 : a.posen.length > 2 ? 8 : 10)
  // Klein (Liste): Standbild aus der Mitte der Bewegung, dort ist sie am deutlichsten
  const frames = klein ? [alle[Math.floor(alle.length / 2)]] : alle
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
  const fuss = (s: Skelett) => s.beine[0][2]
  // Gerät, das an einem Körperpunkt hängt und mitläuft
  const mit = (ort: (s: Skelett) => P, inhalt: ReactNode, klasse = '') => (
    <g className={klasse} transform={`translate(${ort(frames[0])[0].toFixed(1)} ${ort(frames[0])[1].toFixed(1)})`}>
      {laeuft && (
        <animateTransform
          attributeName="transform"
          type="translate"
          values={frames.map((f) => `${ort(f)[0].toFixed(1)} ${ort(f)[1].toFixed(1)}`).join(';')}
          dur={dauer}
          repeatCount="indefinite"
        />
      )}
      {inhalt}
    </g>
  )
  const kabelZiel = a.kabel?.an === 'fuss' ? fuss : hand
  const schiene = a.smith ? hand(frames[0])[0] : null

  return (
    <svg
      className={klein ? 'figur figur--klein' : 'figur'}
      viewBox={klein ? ausschnitt(frames[0]) : '0 -14 120 114'}
      {...(klein ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'Bewegungsablauf' })}
    >
      {a.matte && <rect className="figur__matte" x={4} y={92.5} width={112} height={4} rx={2} />}
      {a.formen?.map((f, i) => <Formteil key={i} f={f} />)}
      {schiene !== null && <line className="figur__gestell" x1={schiene} x2={schiene} y1={-14} y2={92.5} />}
      {a.kabel && (
        <>
          <line className="figur__gestell" x1={a.kabel.von[0]} x2={a.kabel.von[0]} y1={-14} y2={92.5} />
          <circle className="figur__polster" cx={a.kabel.von[0]} cy={a.kabel.von[1]} r={3} />
        </>
      )}
      {bein(1)}
      {arm(1)}
      {a.inHand && a.beide && mit((s) => s.arme[1][2], <GeraetInHand teil={a.inHand} />, 'figur--fern')}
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
      {a.vorne?.map((f, i) => <Formteil key={i} f={f} />)}
      {bein(0)}
      {a.amFuss && mit(fuss, <GeraetInHand teil={a.amFuss.teil} versatz={a.amFuss.versatz} />)}
      {a.kabel && (
        <line className="figur__kabel" x1={a.kabel.von[0]} y1={a.kabel.von[1]} x2={kabelZiel(frames[0])[0].toFixed(1)} y2={kabelZiel(frames[0])[1].toFixed(1)}>
          {anim('x2', frames.map((f) => kabelZiel(f)[0].toFixed(1)))}
          {anim('y2', frames.map((f) => kabelZiel(f)[1].toFixed(1)))}
        </line>
      )}
      {arm(0)}
      {a.inHand && mit(hand, <GeraetInHand teil={a.inHand} />)}
    </svg>
  )
}

function Formteil({ f }: { f: Form }) {
  const k = `figur__${f.art ?? ('linie' in f ? 'gestell' : 'polster')}`
  if ('rect' in f) return <rect className={k} x={f.rect[0]} y={f.rect[1]} width={f.rect[2]} height={f.rect[3]} rx={1.5} />
  if ('linie' in f) return <line className={k} x1={f.linie[0]} y1={f.linie[1]} x2={f.linie[2]} y2={f.linie[3]} />
  if ('kreis' in f) return <circle className={k} cx={f.kreis[0]} cy={f.kreis[1]} r={f.kreis[2]} />
  return <polygon className={k} points={punkte(f.poly)} />
}

function GeraetInHand({ teil, versatz = [0, 0] }: { teil: Teil; versatz?: P }) {
  const v = `translate(${versatz[0]} ${versatz[1]})`
  if (teil === 'kettlebell')
    return (
      <g transform={v}>
        <path className="figur__griff" d="M-3.5 1 Q0 -3.5 3.5 1" />
        <circle className="figur__gewicht" cx={0} cy={6} r={5.5} />
      </g>
    )
  // Bottoms-up: Kugel oben über der Hand
  if (teil === 'kettlebellOben')
    return (
      <g transform={v}>
        <path className="figur__griff" d="M-3.5 -1 Q0 3.5 3.5 -1" />
        <circle className="figur__gewicht" cx={0} cy={-6} r={5.5} />
      </g>
    )
  if (teil === 'kurzhantel')
    return (
      <g transform={v}>
        <rect className="figur__gewicht" x={-6} y={-1.2} width={12} height={2.4} rx={1} />
        <rect className="figur__gewicht" x={-7} y={-3.5} width={3.5} height={7} rx={1} />
        <rect className="figur__gewicht" x={3.5} y={-3.5} width={3.5} height={7} rx={1} />
      </g>
    )
  // Langhantel von der Seite: man sieht die Scheibe
  if (teil === 'scheibe')
    return (
      <g transform={v}>
        <circle className="figur__gewicht" r={8} />
        <circle className="figur__nabe" r={2} />
      </g>
    )
  if (teil === 'rolle')
    return (
      <g transform={`${v} translate(0 1)`}>
        <circle className="figur__polster" r={5} />
        <circle className="figur__nabe" r={1.5} />
      </g>
    )
  if (teil === 'platte')
    return <rect className="figur__polster" x={-2} y={-11} width={4.5} height={22} rx={1.5} transform={`${v} rotate(50)`} />
  if (teil === 'polster') return <circle className="figur__polster" r={4} transform={v} />
  return <rect className="figur__gestell-fl" x={-1.5} y={-4} width={3} height={8} rx={1.5} transform={v} />
}
