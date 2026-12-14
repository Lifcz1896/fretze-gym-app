import type { Animation, P, Pose } from './rig'

// Bildfläche 120 × 100, Boden bei y = 92, Figur blickt nach rechts.
const BODEN = 90 // Höhe der Knöchel, wenn der Fuss flach am Boden steht

/** Aufrecht stehend, Arme hängend. */
function stehen(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x, 46.1],
    rumpf: [180, 180],
    fuesse: [
      [x + 2, BODEN],
      [x - 1, BODEN],
    ],
    haende: [
      [x + 3, 46],
      [x + 1, 46],
    ],
    ...extra,
  }
}

const beide = (p: P): [P, P] => [p, [p[0] - 2, p[1]]]

export const ANIMATIONEN: Record<string, Animation> = {
  'cla-goblet-squat': {
    inHand: 'kettlebell',
    geraete: { matte: true },
    posen: [
      stehen(56, { haende: beide([64, 28]), ellbogen: ['unten', 'unten'] }),
      {
        huefte: [44, 72],
        rumpf: [152, 162],
        fuesse: [
          [58, BODEN],
          [55, BODEN],
        ],
        haende: beide([62, 52]),
        ellbogen: ['unten', 'unten'],
      },
    ],
  },
  'cla-liegestuetz': {
    geraete: { matte: true },
    posen: [
      {
        huefte: [61.9, 71.5],
        rumpf: [107.8, 107.8],
        fuesse: [
          [20, 85],
          [20, 85],
        ],
        zehen: [10, 10],
        knie: ['oben', 'oben'],
        haende: beide([89, BODEN + 1]),
        ellbogen: ['oben', 'oben'],
      },
      {
        huefte: [63.8, 80.7],
        rumpf: [95.6, 95.6],
        fuesse: [
          [20, 85],
          [20, 85],
        ],
        zehen: [10, 10],
        knie: ['oben', 'oben'],
        haende: beide([89, BODEN + 1]),
        ellbogen: ['oben', 'oben'],
      },
    ],
  },
  'cla-kettlebell-swing': {
    inHand: 'kettlebell',
    geraete: { matte: true },
    dauer: 1.8,
    posen: [
      {
        huefte: [44, 52],
        rumpf: [122, 118],
        fuesse: [
          [56, BODEN],
          [53, BODEN],
        ],
        haende: beide([56, 64]),
        ellbogen: ['unten', 'unten'],
      },
      stehen(54, { haende: beide([82, 24]), ellbogen: ['unten', 'unten'] }),
    ],
  },
  'cla-klimmzuege': {
    geraete: { reck: 10 },
    posen: [
      {
        huefte: [59, 66],
        rumpf: [180, 180],
        fuesse: [
          [52, 92],
          [50, 92],
        ],
        haende: beide([61, 11]),
        ellbogen: ['vorne', 'vorne'],
        zehen: [40, 40],
      },
      {
        huefte: [58, 47],
        rumpf: [180, 182],
        fuesse: [
          [52, 74],
          [50, 74],
        ],
        haende: beide([61, 11]),
        ellbogen: ['vorne', 'vorne'],
        zehen: [40, 40],
      },
    ],
  },
  'cla-rueckwaerts-ausfallschritte': {
    geraete: { matte: true },
    dauer: 2.6,
    posen: [
      stehen(56),
      {
        huefte: [48, 66],
        rumpf: [180, 180],
        fuesse: [
          [62, BODEN],
          [30, 86],
        ],
        zehen: [90, 50],
        knie: ['vorne', 'unten'],
        haende: [
          [51, 66],
          [49, 66],
        ],
      },
    ],
  },
}
