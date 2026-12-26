import { useId, useState } from 'react'
import { Button } from '../components/Button'
import { FilterKnoepfe } from '../components/FilterKnoepfe'
import { GrosserTitel } from '../components/GrosserTitel'
import { TextField } from '../components/TextField'
import { MUSKELGRUPPEN } from '../data/catalog'
import { eigeneLoeschen, eigeneSpeichern } from '../data/eigeneUebungen'
import type { Uebung } from '../data/catalog'

type Props = {
  bestehend?: Uebung // zum Bearbeiten, sonst neu
  onZurueck: () => void
  onGespeichert: (id: string) => void
  onGeloescht?: () => void
}

const MIT = 'Mit Gewicht'
const OHNE = 'Nur Körpergewicht'
const zeilen = (t: string) => t.split('\n').map((z) => z.trim()).filter(Boolean)

/** Eigene Übung erfassen oder bearbeiten. Ohne Figur, Erklärung frei wählbar. */
export function EigeneUebungForm({ bestehend, onZurueck, onGespeichert, onGeloescht }: Props) {
  const [name, setName] = useState(bestehend?.name ?? '')
  const [gruppe, setGruppe] = useState(bestehend?.gruppe ?? MUSKELGRUPPEN[0])
  const [geraet, setGeraet] = useState(bestehend?.geraet ?? '')
  const [gewicht, setGewicht] = useState(bestehend?.koerpergewicht ? OHNE : MIT)
  const [schritte, setSchritte] = useState((bestehend?.schritte ?? []).join('\n'))
  const [tipps, setTipps] = useState((bestehend?.tipps ?? []).join('\n'))
  const [fehler, setFehler] = useState('')
  const [sicher, setSicher] = useState(false)
  const idSchritte = useId()
  const idTipps = useId()

  const speichern = async () => {
    if (!name.trim()) return setFehler('Bitte gib der Übung einen Namen.')
    const id = await eigeneSpeichern(
      { name: name.trim(), gruppe, geraet: geraet.trim() || undefined, koerpergewicht: gewicht === OHNE, schritte: zeilen(schritte), tipps: zeilen(tipps) },
      bestehend?.id,
    )
    onGespeichert(id)
  }

  const loeschen = async () => {
    if (!bestehend) return
    if (!sicher) return setSicher(true)
    await eigeneLoeschen(bestehend.id)
    onGeloescht?.()
  }

  return (
    <div className="vollbild vollbild--oben">
      <section className="screen formular">
        <GrosserTitel titel={bestehend ? 'Übung bearbeiten' : 'Eigene Übung'} onZurueck={onZurueck} />
        <TextField label="Name" value={name} fehler={fehler} autoComplete="off" onChange={(e) => (setName(e.target.value), setFehler(''))} />
        <div className="field">
          <span className="field__label">Muskelgruppe</span>
          <FilterKnoepfe label="Muskelgruppe" optionen={MUSKELGRUPPEN} wert={gruppe} onWechsel={setGruppe} />
        </div>
        <TextField label="Gerät (optional)" value={geraet} autoComplete="off" onChange={(e) => setGeraet(e.target.value)} />
        <div className="field">
          <span className="field__label">Erfassen</span>
          <FilterKnoepfe label="Erfassen" optionen={[MIT, OHNE]} wert={gewicht} onWechsel={setGewicht} />
        </div>
        <div className="field">
          <label className="field__label" htmlFor={idSchritte}>So geht's (ein Schritt pro Zeile)</label>
          <textarea id={idSchritte} className="field__input field__input--mehrzeilig" rows={4} value={schritte} onChange={(e) => setSchritte(e.target.value)} />
        </div>
        <div className="field">
          <label className="field__label" htmlFor={idTipps}>Darauf achten (ein Tipp pro Zeile)</label>
          <textarea id={idTipps} className="field__input field__input--mehrzeilig" rows={3} value={tipps} onChange={(e) => setTipps(e.target.value)} />
        </div>
        {bestehend && (
          <Button variante="text" className="formular__loeschen" onClick={loeschen}>
            {sicher ? 'Wirklich löschen? Nochmals tippen' : 'Übung löschen'}
          </Button>
        )}
      </section>
      <div className="fuss">
        <Button onClick={speichern}>Speichern</Button>
      </div>
    </div>
  )
}
