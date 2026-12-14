import { Button } from '../components/Button'
import { uebung } from '../data/catalog'
import { Figur } from '../components/figur/Figur'

type Props = { id: string; onZurueck: () => void }

/** Detailansicht: erklärt eine Übung. */
export function UebungDetail({ id, onZurueck }: Props) {
  const u = uebung(id)
  return (
    <div className="vollbild vollbild--oben">
      <section className="screen">
        <Button variante="text" className="zurueck" onClick={onZurueck}>
          Zurück
        </Button>
        {u ? (
          <>
            <p className="label">{u.geraet ? `${u.gruppe} · ${u.geraet}` : u.gruppe}</p>
            <h1 className="title">{u.name}</h1>
            <Figur id={u.id} />
            <h2 className="label screen__abstand">So geht's</h2>
            <ol className="schritte">
              {(u.schritte ?? []).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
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
            {u.platzhalter && <p className="label screen__abstand">Platzhalter-Text, wird mit der echten Liste ersetzt.</p>}
          </>
        ) : (
          <p className="leer">Übung nicht gefunden.</p>
        )}
      </section>
    </div>
  )
}
