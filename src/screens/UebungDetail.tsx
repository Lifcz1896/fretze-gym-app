import { useState } from 'react'
import { Button } from '../components/Button'
import { GrosserTitel } from '../components/GrosserTitel'
import { alsUebung, uebung } from '../data/catalog'
import { db } from '../data/db'
import { useLive } from '../data/useLive'
import { Figur } from '../components/figur/Figur'
import { EigeneUebungForm } from './EigeneUebungForm'

type Props = { id: string; onZurueck: () => void }

/** Detailansicht: erklärt eine Übung. */
export function UebungDetail({ id, onZurueck }: Props) {
  // Eigene Übungen live lesen, damit Änderungen sofort sichtbar sind
  const eigen = useLive(() => db.eigeneUebungen.get(id), [id])
  const u = eigen ? alsUebung(eigen) : uebung(id)
  const [bearbeiten, setBearbeiten] = useState(false)
  return (
    <div className="vollbild vollbild--oben">
      <section className="screen">
        <GrosserTitel
          titel={u?.name ?? 'Übung'}
          oberzeile={u ? (u.geraet ? `${u.gruppe} · ${u.geraet}` : u.gruppe) : undefined}
          onZurueck={onZurueck}
        />
        {u ? (
          <>
            <Figur id={u.id} />
            {(u.schritte ?? []).length > 0 && (
              <>
                <h2 className="label screen__abstand">So geht's</h2>
                <ol className="schritte">
                  {(u.schritte ?? []).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </>
            )}
            {u.tipps && u.tipps.length > 0 && (
              <>
                <h2 className="label screen__abstand">Darauf achten</h2>
                <ul className="tipps">
                  {u.tipps.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            )}
            {u.eigene && (u.schritte ?? []).length === 0 && <p className="leer leer--klein">Noch keine Erklärung erfasst.</p>}
            {u.platzhalter && <p className="label screen__abstand">Platzhalter-Text, wird mit der echten Liste ersetzt.</p>}
            {u.eigene && (
              <Button variante="sekundaer" className="screen__abstand" onClick={() => setBearbeiten(true)}>
                Übung bearbeiten
              </Button>
            )}
          </>
        ) : (
          <p className="leer">Übung nicht gefunden.</p>
        )}
      </section>
      {bearbeiten && u && (
        <EigeneUebungForm bestehend={u} onZurueck={() => setBearbeiten(false)} onGespeichert={() => setBearbeiten(false)} onGeloescht={onZurueck} />
      )}
    </div>
  )
}
