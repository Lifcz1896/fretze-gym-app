import type { TimerEinstellung } from '../types'

/** Fertige Mobility-Programme. Sie leben im Code, nicht in der Datenbank. */
export type Programm = {
  id: string
  name: string
  ziel: string // kurzer Hinweis, was das Programm bewirken soll
  uebungIds: string[]
  timer: TimerEinstellung
}

// Grundlage: Übersichtsarbeiten zum Dehnen (u. a. Behm et al. 2016, Appl Physiol Nutr Metab)
// empfehlen statisches oder PNF-Dehnen von insgesamt etwa 30 bis 60 Sekunden pro Muskel und Einheit,
// regelmässig mehrmals pro Woche. Die Rumpfübungen folgen den «Big 3» nach Stuart McGill.
export const PROGRAMME: Programm[] = [
  {
    id: 'prog-huefte',
    name: 'Hüftmobilität',
    ziel: 'Mehr Beweglichkeit in Hüftbeugern, Gesäss und Adduktoren. Gut nach langem Sitzen.',
    uebungIds: [
      'mob-black-roll-gesaess',
      'mob-90-90-hueftrotation',
      'mob-couch-stretch',
      'mob-taubenhaltung',
      'mob-adduktoren-wippen',
      'mob-tiefe-hocke-halten',
    ],
    timer: { belastung: 45, pause: 15, runden: 2, rundenpause: 30 },
  },
  {
    id: 'prog-ruecken',
    name: 'Rückenhaltung',
    ziel: 'Brustwirbelsäule aufrichten und den Rumpf stabilisieren. Für eine aufrechte Haltung.',
    uebungIds: [
      'mob-black-roll-brustwirbelsaeule-strecken',
      'mob-offenes-buch',
      'mob-katze-kuh',
      'mob-mcgill-curl-up',
      'mob-bird-dog',
      'mob-seitstuetz',
      'mob-wandengel',
    ],
    timer: { belastung: 40, pause: 15, runden: 2, rundenpause: 30 },
  },
  {
    id: 'prog-schultern',
    name: 'Schultern',
    ziel: 'Schultern öffnen, Überkopf-Beweglichkeit und Schulterblatt-Kontrolle verbessern.',
    uebungIds: [
      'mob-black-roll-latissimus',
      'mob-wandengel',
      'mob-haengen-an-der-stange',
      'mob-schulterblatt-liegestuetze',
      'mob-brustdehnung-am-tuerrahmen',
      'mob-y-t-w-liegend',
    ],
    timer: { belastung: 40, pause: 15, runden: 2, rundenpause: 30 },
  },
  {
    id: 'prog-spagat',
    name: 'Spagat',
    ziel: 'Schrittweise Richtung Längs- und Seitspagat mit Halte- und PNF-Dehnungen. Regelmässig, nie mit Gewalt.',
    uebungIds: [
      'mob-black-roll-oberschenkel-vorne',
      'mob-couch-stretch',
      'mob-halbspagat',
      'mob-pnf-dehnung-oberschenkel-rueckseite',
      'mob-froschdehnung',
      'mob-pancake-dehnung',
    ],
    timer: { belastung: 60, pause: 15, runden: 2, rundenpause: 30 },
  },
]
