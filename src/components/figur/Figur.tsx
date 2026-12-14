import { useEffect, useState } from 'react'
import { ANIMATIONEN } from './animationen'
import { bilder, type P, type Skelett, type Teil } from './rig'

const punkte = (ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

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

/** Kurzanimation einer Übung: Figur bewegt sich zwischen Start- und Endposition (SVG, offline). */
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
  const hand = (s: Skelett) => s.arme[0][2]

  return (
    <svg className={klein ? 'figur figur--klein' : 'figur'} viewBox="0 0 120 100" role="img" aria-label="Bewegungsablauf">
      {a.geraete?.matte && <line className="figur__boden" x1={6} x2={114} y1={93} y2={93} />}
      {a.geraete?.reck !== undefined && <line className="figur__geraet" x1={30} x2={100} y1={a.geraete.reck} y2={a.geraete.reck} />}
      {a.geraete?.bank && <rect className="figur__bank" x={a.geraete.bank[0]} y={a.geraete.bank[1]} width={a.geraete.bank[2]} height={a.geraete.bank[3]} />}
      {linie((s) => s.beine[1], 'figur__glied figur__glied--fern')}
      {linie((s) => s.arme[1], 'figur__glied figur__glied--fern')}
      {linie((s) => s.rumpf, 'figur__glied figur__rumpf')}
      <circle className="figur__kopf" r={6} cx={frames[0].kopf[0]} cy={frames[0].kopf[1]}>
        {anim('cx', frames.map((f) => f.kopf[0].toFixed(1)))}
        {anim('cy', frames.map((f) => f.kopf[1].toFixed(1)))}
      </circle>
      {linie((s) => s.beine[0], 'figur__glied')}
      {linie((s) => s.arme[0], 'figur__glied')}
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
        <path className="figur__griff" d="M-3 0 Q0 -3 3 0" />
        <circle className="figur__gewicht" cx={0} cy={5} r={5} />
      </>
    )
  if (teil === 'kurzhantel') return <rect className="figur__gewicht" x={-5} y={-2} width={10} height={4} rx={1} />
  return <line className="figur__geraet" x1={-8} x2={8} y1={0} y2={0} />
}
