import type { Uebung } from './types'

// PLATZHALTER-Katalog Mobility: wird durch die echte Liste ersetzt.
const L = (gruppe: string, namen: string[]): Uebung[] =>
  namen.map((name) => ({ id: 'mob-' + slugify(name), name, art: 'mobility', gruppe, platzhalter: true }))

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const MOBILITY: Uebung[] = [
  ...L('Hüfte', [
    'Hüftbeuger-Dehnung',
    '90/90 Hüftrotation',
    'Taubenhaltung',
    'Tiefe Hocke halten',
    'Hüftkreisen im Vierfüssler',
    'Froschdehnung',
    'Seitlicher Ausfallschritt halten',
    'Glute-Dehnung liegend',
  ]),
  ...L('Schultern', [
    'Armkreisen',
    'Schulter-Dislocates mit Band',
    'Wandengel',
    'Brustdehnung am Türrahmen',
    'Faden einfädeln',
    'Schulterblatt-Liegestütze',
    'Trizeps-Dehnung',
    'Querdehnung Schulter',
  ]),
  ...L('Wirbelsäule', [
    'Katze-Kuh',
    'Kindhaltung',
    'Kobra',
    'Rotation im Sitzen',
    'Offenes Buch',
    'Weltbeste Dehnung',
    'Jefferson Curl leicht',
  ]),
  ...L('Beine', [
    'Oberschenkel-Rückseite stehend',
    'Quadrizeps-Dehnung',
    'Waden-Dehnung an der Wand',
    'Herabschauender Hund',
    'Knöchelmobilisation',
    'Adduktoren-Dehnung',
    'Frosch-Hocke',
  ]),
]
