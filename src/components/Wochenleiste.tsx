import type { Woche } from '../data/statistik'

const WT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

/** Die laufende Woche: trainierte Tage gefüllt, heute umrandet. */
export function Wochenleiste({ woche }: { woche: Woche }) {
  const n = woche.trainings
  return (
    <div className="woche">
      <div className="woche__kopf">
        <span>Diese Woche</span>
        <span>{n === 1 ? '1 Training' : `${n} Trainings`}</span>
      </div>
      <ol className="woche__tage">
        {woche.tage.map((t, i) => (
          <li key={t.datum} className="woche__tag">
            <span className="woche__wt">{WT[i]}</span>
            <span
              className={`woche__zahl${t.trainiert ? ' woche__zahl--trainiert' : ''}${t.heute ? ' woche__zahl--heute' : ''}`}
              aria-label={`${WT[i]} ${new Date(t.datum).getDate()}.${t.trainiert ? ', trainiert' : ''}${t.heute ? ', heute' : ''}`}
            >
              {new Date(t.datum).getDate()}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
