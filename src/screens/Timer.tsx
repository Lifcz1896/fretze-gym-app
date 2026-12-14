import { GrosserTitel } from '../components/GrosserTitel'
import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Hinweis } from '../components/Hinweis'
import { Zahlenwaehler } from '../components/Zahlenwaehler'
import { gesamtMs, planen } from '../timer/engine'
import { type Einstellungen, ladeEinstellungen, speichereEinstellungen } from '../timer/einstellungen'
import { mmss } from '../timer/format'
import { wakeLockVerfuegbar } from '../timer/wakeLock'

type Props = { onStart: (e: Einstellungen) => void }

export function Timer({ onStart }: Props) {
  const [e, setE] = useState<Einstellungen>(ladeEinstellungen)
  useEffect(() => speichereEinstellungen(e), [e])
  const set = (k: keyof Einstellungen) => (w: number) => setE((alt) => ({ ...alt, [k]: w }))
  const dauer = gesamtMs(planen({ ...e, countdown: 0 })) / 1000

  return (
    <section className="screen">
      <GrosserTitel titel="Timer" />
      <div className="liste">
        <Zahlenwaehler label="Belastung" wert={e.belastung} min={5} max={600} schritt={5} format={mmss} onWechsel={set('belastung')} />
        <Zahlenwaehler label="Pause" wert={e.pause} min={0} max={300} schritt={5} format={mmss} onWechsel={set('pause')} />
        <Zahlenwaehler label="Übungen" wert={e.uebungen} min={1} max={30} schritt={1} onWechsel={set('uebungen')} />
        <Zahlenwaehler label="Runden" wert={e.runden} min={1} max={20} schritt={1} onWechsel={set('runden')} />
        <Zahlenwaehler label="Rundenpause" wert={e.rundenpause} min={0} max={600} schritt={5} format={mmss} onWechsel={set('rundenpause')} />
      </div>
      <p className="label">Dauer {mmss(dauer)}</p>
      <Hinweis>Bildschirm nicht sperren, sonst keine Töne.</Hinweis>
      {!wakeLockVerfuegbar && (
        <Hinweis>Dein iPhone hält den Bildschirm nicht selbst an. Stelle „Automatische Sperre“ auf „Nie“.</Hinweis>
      )}
      <Button onClick={() => onStart(e)}>Start</Button>
    </section>
  )
}
