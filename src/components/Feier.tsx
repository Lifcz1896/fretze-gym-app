import { useEffect, useRef, useState } from 'react'
import { anzahlTrainings } from '../data/saetze'
import { Button } from './Button'

export type FeierZahl = { label: string; wert: number; einheit?: string }

type Props = { name: string; zahlen: FeierZahl[]; rekord?: string | null; onFertig: () => void }

const SCHILD = 'M100 2L194 34C194 128 158 194 100 234C42 194 6 128 6 34Z'
const SCHICHTEN = Array.from({ length: 13 }, (_, i) => ({ z: -7 + i * (14 / 12), kante: i % 3 === 0 }))
const FUNKEN = [
  { x: 18, y: 20, d: 18, t: 2.2 },
  { x: 78, y: 18, d: 14, t: 2.7 },
  { x: 82, y: 36, d: 20, t: 3.1 },
  { x: 15, y: 39, d: 12, t: 3.5 },
  { x: 51, y: 13, d: 12, t: 2.5 },
]

const ruhig = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Teil = { x: number; y: number; vx: number; vy: number; c: string; w: number; h: number; r: number; vr: number; kipp: number; vk: number; rund: boolean; wackel: number }

/** Abschluss nach jedem Workout: goldene Medaille, Konfetti, Kennzahlen zählen hoch. */
export function Feier({ name, zahlen, rekord, onFertig }: Props) {
  const [lauf, setLauf] = useState(1)
  const [t, setT] = useState(ruhig() ? 1 : 0)
  const [nummer, setNummer] = useState<number | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    void anzahlTrainings().then(setNummer)
  }, [])

  useEffect(() => {
    if (ruhig()) return setT(1)
    setT(0)
    const cv = canvas.current
    const g = cv?.getContext('2d')
    const teile: Teil[] = []
    const timer: number[] = []
    let raf = 0
    let zahlRaf = 0
    if (cv && g) {
      const dpr = window.devicePixelRatio || 1
      const B = cv.clientWidth
      const H = cv.clientHeight
      cv.width = B * dpr
      cv.height = H * dpr
      const stil = getComputedStyle(cv)
      const farben = [1, 2, 3, 4, 5, 6].map((i) => stil.getPropertyValue(`--konfetti-${i}`).trim())
      const teil = (x: number, y: number, vx: number, vy: number): Teil => ({
        x, y, vx, vy,
        c: farben[(Math.random() * farben.length) | 0],
        w: 6 + Math.random() * 6, h: 10 + Math.random() * 8,
        r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3,
        kipp: Math.random() * 6.28, vk: 0.08 + Math.random() * 0.12,
        rund: Math.random() < 0.25, wackel: Math.random() * 6.28,
      })
      const stoss = (x: number, richtung: number) => {
        for (let i = 0; i < 90; i++) {
          const a = ((-60 - Math.random() * 25) * Math.PI) / 180
          const v = 11 + Math.random() * 9
          teile.push(teil(x, H - 80, Math.cos(a) * v * richtung, Math.sin(a) * v))
        }
      }
      const regen = () => {
        for (let i = 0; i < 70; i++) teile.push(teil(Math.random() * B, -20 - Math.random() * 500, (Math.random() - 0.5) * 1.5, 1 + Math.random() * 2))
      }
      const startZeit = performance.now()
      const schritt = () => {
        g.setTransform(dpr, 0, 0, dpr, 0, 0)
        g.clearRect(0, 0, B, H)
        for (const p of teile) {
          p.vx *= 0.985
          p.vy = p.vy * 0.985 + 0.24
          p.wackel += 0.06
          p.x += p.vx + Math.sin(p.wackel) * 0.8
          p.y += Math.min(p.vy, 4.2 + Math.sin(p.wackel) * 0.6)
          p.r += p.vr
          p.kipp += p.vk
          g.save()
          g.translate(p.x, p.y)
          g.rotate(p.r)
          g.scale(1, Math.cos(p.kipp))
          g.fillStyle = p.c
          if (p.rund) {
            g.beginPath()
            g.arc(0, 0, p.w / 2, 0, 6.28)
            g.fill()
          } else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
          g.restore()
        }
        for (let i = teile.length - 1; i >= 0; i--) if (teile[i].y > H + 40) teile.splice(i, 1)
        // weiterzeichnen, bis Stoss und Regen gestartet und alle Teile unten raus sind
        raf = teile.length > 0 || performance.now() < startZeit + 2000 ? requestAnimationFrame(schritt) : 0
      }
      timer.push(window.setTimeout(() => (stoss(0, 1), stoss(B, -1)), 900))
      timer.push(window.setTimeout(regen, 1500))
      raf = requestAnimationFrame(schritt)
    }
    // Kennzahlen zählen ab 1.5 s hoch
    const t0 = performance.now() + 1500
    const zaehlen = (jetzt: number) => {
      const x = Math.max(0, Math.min(1, (jetzt - t0) / 1300))
      setT(1 - Math.pow(1 - x, 3))
      if (x < 1) zahlRaf = requestAnimationFrame(zaehlen)
    }
    zahlRaf = requestAnimationFrame(zaehlen)
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(zahlRaf)
      timer.forEach(clearTimeout)
    }
  }, [lauf])

  const datum = new Date()
  return (
    <section className="feier">
      <svg className="feier__strahlen" viewBox="0 0 390 230" preserveAspectRatio="xMidYMin slice" aria-hidden>
        <path className="feier__strahl" d="M138 0h44l32 176h-30z" />
        <path className="feier__strahl feier__strahl--hell" d="M152 0h16l30 176h-14z" />
        <path className="feier__strahl" d="M252 0h-44l-32 176h30z" />
        <path className="feier__strahl feier__strahl--hell" d="M238 0h-16l-30 176h14z" />
      </svg>
      <div className="feier__buehne">
        <div className="feier__glanz" aria-hidden />
        {FUNKEN.map((f, i) => (
          <svg key={i} className="feier__funke" viewBox="0 0 20 20" aria-hidden style={{ left: `${f.x}%`, top: `${f.y * 2}%`, width: f.d, height: f.d, animationDelay: `${f.t}s` }}>
            <path d="M10 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
          </svg>
        ))}
        <div className="medaille" role="img" aria-label="Goldene Medaille in Schildform mit Hantel">
          <div key={lauf} className="medaille__rein">
            <div className="medaille__schwingen">
              {SCHICHTEN.map((s, i) => (
                <div key={i} className={`medaille__schicht${s.kante ? ' medaille__schicht--kante' : ''}`} style={{ transform: `translateZ(${s.z.toFixed(2)}px)` }} />
              ))}
              <div className="medaille__seite medaille__seite--vorne">
                <svg viewBox="0 0 200 236">
                  <defs>
                    <linearGradient id="gold1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" className="gold-a" />
                      <stop offset=".45" className="gold-b" />
                      <stop offset="1" className="gold-c" />
                    </linearGradient>
                    <linearGradient id="gold2" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0" className="gold-d" />
                      <stop offset=".5" className="gold-e" />
                      <stop offset="1" className="gold-f" />
                    </linearGradient>
                  </defs>
                  <path d={SCHILD} fill="url(#gold1)" />
                  <path className="medaille__innen" d="M100 18L180 45C179 126 148 182 100 216C52 182 21 126 20 45Z" fill="url(#gold2)" />
                  <path className="medaille__rille" d="M100 26L172 50C171 124 143 176 100 207C57 176 29 124 28 50Z" />
                  <g className="medaille__hantel" transform="translate(0 -6)">
                    <rect x="56" y="108" width="88" height="11" rx="3" />
                    <rect x="48" y="95" width="11" height="37" rx="3.5" />
                    <rect x="141" y="95" width="11" height="37" rx="3.5" />
                    <rect x="60" y="82" width="15" height="63" rx="4.5" />
                    <rect x="125" y="82" width="15" height="63" rx="4.5" />
                    <path className="medaille__licht" d="M63 86v55M128 86v55M58 113h84" />
                  </g>
                  <text className="medaille__schrift" x="100" y="174" textAnchor="middle">
                    FRETZE
                  </text>
                </svg>
                <div className="medaille__schein" />
              </div>
              <div className="medaille__seite medaille__seite--hinten">
                <svg viewBox="0 0 200 236">
                  <path className="medaille__rueckseite" d={SCHILD} />
                  <path className="medaille__rueckrand" d="M100 18L180 45C179 126 148 182 100 216C52 182 21 126 20 45Z" />
                  <text className="medaille__rueck-titel" x="100" y="104" textAnchor="middle">
                    {nummer ? `Training ${nummer}` : 'Training'}
                  </text>
                  <text className="medaille__rueck-datum" x="100" y="134" textAnchor="middle">
                    {datum.toLocaleDateString('de-CH')}
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div key={`t${lauf}`} className="feier__text feier__auf" style={{ animationDelay: '1.3s' }}>
        <h1 className="feier__titel">Workout geschafft</h1>
        <p className="feier__unter">
          {name}, {datum.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
      </div>

      <div key={`z${lauf}`} className="feier__zahlen feier__auf" style={{ animationDelay: '1.5s' }}>
        {zahlen.map((z) => (
          <div key={z.label} className="feier__zahl">
            <span className="feier__zahl-label">{z.label}</span>
            <span className="feier__zahl-wert">
              {Math.round(z.wert * t).toLocaleString('de-CH')}
              {z.einheit && <span className="feier__zahl-einheit">{z.einheit}</span>}
            </span>
          </div>
        ))}
      </div>

      {rekord && (
        <p key={`r${lauf}`} className="feier__rekord feier__auf" style={{ animationDelay: '1.8s' }}>
          <svg viewBox="0 0 20 20" aria-hidden>
            <path d="M10 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
          </svg>
          {rekord}
        </p>
      )}

      <canvas ref={canvas} className="feier__konfetti" aria-hidden />

      <div className="feier__knoepfe">
        <Button variante="text" onClick={() => setLauf((n) => n + 1)}>
          Nochmal feiern
        </Button>
        <Button onClick={onFertig}>Fertig</Button>
      </div>
    </section>
  )
}
