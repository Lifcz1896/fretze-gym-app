import { Plus } from '@phosphor-icons/react/dist/csr/Plus'
import type { ReactNode } from 'react'
import { satzText } from './SatzListe'

type Werte = { gewichtKg: number; wiederholungen: number }

type Props = {
  geplant: number
  erledigt: Werte[]
  vorschau: Werte // Werte in den Feldern, gelten für den aktuellen und die offenen Sätze
  koerpergewicht?: boolean
  bearbeite: number | null
  speichert?: boolean
  onSpeichern: () => void // Kreis beim aktuellen Satz antippen
  onAendern: (i: number) => void // erledigten Satz antippen
  onPlus: () => void
  felder: ReactNode // Eingabefelder, erscheinen unter dem aktuellen bzw. geänderten Satz
}

/** Alle Sätze einer Übung als Gruppe: erledigte mit Häkchen, der aktuelle mit Eingabe. */
export function SatzGruppe({ geplant, erledigt, vorschau, koerpergewicht, bearbeite, speichert, onSpeichern, onAendern, onPlus, felder }: Props) {
  const anzahl = Math.max(geplant, erledigt.length)
  const aktuell = bearbeite ?? (erledigt.length < anzahl ? erledigt.length : null)
  return (
    <div className="satzgruppe">
      <ol className="satzgruppe__liste" aria-label="Sätze">
        {Array.from({ length: anzahl }, (_, i) => {
          const fertig = i < erledigt.length
          const w = fertig && i !== bearbeite ? erledigt[i] : vorschau
          const text = satzText(w.gewichtKg, w.wiederholungen, koerpergewicht)
          const istAktuell = i === aktuell
          const klasse = `satz${istAktuell ? ' satz--aktuell' : ''}${fertig ? ' satz--fertig' : ''}`
          return (
            <li key={i} className={klasse}>
              <div className="satz__zeile">
                <span className="satz__nr">{i + 1}</span>
                {fertig ? (
                  <button type="button" className="satz__text satz__text--knopf" aria-label={`Satz ${i + 1} ändern: ${text}`} onClick={() => onAendern(i)}>
                    {text}
                  </button>
                ) : (
                  <span className="satz__text">{text}</span>
                )}
                {fertig ? (
                  <span className="satz__marke--fertig" aria-hidden>
                    <svg className="satz__haken" viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                ) : istAktuell ? (
                  <button type="button" className="satz__marke-knopf" aria-label={`Satz ${i + 1} abhaken`} disabled={speichert} onClick={onSpeichern}>
                    <span className="satz__marke" />
                  </button>
                ) : (
                  <span className="satz__marke--offen" aria-hidden />
                )}
              </div>
              {istAktuell && <div className="satz__felder">{felder}</div>}
            </li>
          )
        })}
      </ol>
      <button type="button" className="satzgruppe__plus" onClick={onPlus}>
        <Plus size={18} weight="bold" aria-hidden />
        Satz hinzufügen
      </button>
    </div>
  )
}
