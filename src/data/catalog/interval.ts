import type { Uebung } from './types'

// PLATZHALTER-Katalog Interval: wird durch die echte Liste ersetzt.
const L = (gruppe: string, namen: string[]): Uebung[] =>
  namen.map((name) => ({ id: 'int-' + slugify(name), name, art: 'interval', gruppe, platzhalter: true }))

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const INTERVAL: Uebung[] = [
  ...L('Ganzkörper', [
    'Burpees',
    'Hampelmann',
    'Mountain Climbers',
    'Kettlebell Swings',
    'Bergsteiger seitlich',
    'Seilspringen',
    'Thruster mit Kurzhanteln',
    'Bear Crawl',
    'Sprawls',
    'Man Maker',
  ]),
  ...L('Beine', [
    'Kniebeugen',
    'Sprungkniebeugen',
    'Ausfallschritte',
    'Ausfallschritte gesprungen',
    'Wandsitzen',
    'Step-ups',
    'Sumo-Kniebeugen',
    'Glute Bridge',
    'Wadenheben',
    'Seitliche Ausfallschritte',
  ]),
  ...L('Oberkörper', [
    'Liegestütze',
    'Knie-Liegestütze',
    'Trizeps-Dips',
    'Schulterdrücken',
    'Rudern vorgebeugt',
    'Pike Push-ups',
    'Plank zu Liegestütz',
    'Battle Rope',
    'Bizepscurls',
    'Seitheben',
  ]),
  ...L('Core', [
    'Plank',
    'Seitstütz',
    'Crunches',
    'Russian Twists',
    'Beinheben',
    'Hollow Hold',
    'Fahrrad-Crunches',
    'Dead Bug',
    'Superman',
    'Plank-Schulterklopfen',
  ]),
]
