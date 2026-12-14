import type { Animation, Pose } from './rig'
import { BODEN, ausfall, bauch, beide, gerade, hocke, ruecken, stehen, stuetz, stuetzUnten, unterarmstuetz, vier, wand } from './posen'
import { CLASSIC_ANIM, druckenStehend, rudernSmith } from './classic'

const sprung = (x: number, extra: Partial<Pose> = {}): Pose =>
  stehen(x, {
    huefte: [x, 38],
    fuesse: [
      [x + 2, 82],
      [x - 1, 82],
    ],
    zehen: [40, 40],
    ...extra,
  })

const burpee: Pose[] = [
  stehen(56, { haende: beide([60, 46]) }),
  hocke(58, { haende: beide([72, BODEN + 1]), ellbogen: ['hinten', 'hinten'] }),
  stuetz(),
  hocke(58, { haende: beide([72, BODEN + 1]), ellbogen: ['hinten', 'hinten'] }),
  sprung(56, { haende: beide([58, -10]) }),
]

const crunchFuesse = { fuesse: [[80, BODEN], [78, BODEN]] as [[number, number], [number, number]], zehen: [90, 90] as [number, number] }

export const INTERVAL_ANIM: Record<string, Animation> = {
  'int-bulgarian-split-squat-ohne-gewicht': { ...CLASSIC_ANIM['cla-bulgarian-split-squat'], inHand: undefined, beide: false },
  'int-russian-twists': { ...CLASSIC_ANIM['cla-russian-twist-mit-kettlebell'], inHand: 'kurzhantel' },
  'int-burpees': { matte: true, dauer: 3, posen: burpee },
  'int-sprawls': { matte: true, dauer: 2.6, posen: [stehen(56, { haende: beide([60, 46]) }), hocke(58, { haende: beide([72, BODEN + 1]) }), stuetzUnten({ huefte: [63.8, 84], rumpf: [92, 98] }), hocke(58, { haende: beide([72, BODEN + 1]) })] },
  'int-squat-thrust': { matte: true, dauer: 2, posen: [hocke(58, { haende: beide([72, BODEN + 1]), ellbogen: ['hinten', 'hinten'] }), stuetz()] },
  'int-devil-press': {
    matte: true,
    dauer: 3,
    inHand: 'kurzhantel',
    beide: true,
    posen: [stuetz({ haende: beide([89, 88]) }), hocke(58, { haende: beide([72, 88]), ellbogen: ['hinten', 'hinten'] }), stehen(56, { haende: beide([58, -10]) }), hocke(58, { haende: beide([72, 88]), ellbogen: ['hinten', 'hinten'] })],
  },
  'int-man-maker': {
    matte: true,
    dauer: 3.4,
    inHand: 'kurzhantel',
    beide: true,
    posen: [
      stuetz({ haende: beide([89, 88]) }),
      stuetz({ haende: [[76, 74], [87, 88]], ellbogen: ['oben', 'oben'] }),
      hocke(58, { haende: beide([72, 88]), ellbogen: ['hinten', 'hinten'] }),
      stehen(56, { haende: beide([61, 15]), ellbogen: ['unten', 'unten'] }),
      stehen(56, { haende: beide([58, -10]) }),
      hocke(58, { haende: beide([72, 88]), ellbogen: ['hinten', 'hinten'] }),
    ],
  },
  // Arme und Beine gehen seitlich: von der Seite gesehen wirken sie in der Waagrechten kurz
  'int-hampelmann': {
    matte: true,
    dauer: 1.4,
    posen: [
      stehen(56, { haende: beide([58, 46]) }),
      sprung(56, { huefte: [56, 40], haende: beide([57, 20]), armKurz: [0.12, 0.12], fuesse: [[57, 84], [55, 84]], beinKurz: [0.95, 0.95] }),
      stehen(56, { haende: beide([57, -10]), beinKurz: [0.93, 0.93], huefte: [56, 49] }),
      sprung(56, { huefte: [56, 40], haende: beide([57, 20]), armKurz: [0.12, 0.12], fuesse: [[57, 84], [55, 84]], beinKurz: [0.95, 0.95] }),
    ],
  },
  'int-mountain-climbers': {
    matte: true,
    dauer: 1.2,
    posen: [stuetz({ fuesse: [[56, 84], [20, 85]], knie: ['vorne', 'oben'], zehen: [40, 10] }), stuetz({ fuesse: [[20, 85], [56, 84]], knie: ['oben', 'vorne'], zehen: [10, 40] })],
  },
  'int-thruster-mit-kurzhanteln': {
    matte: true,
    inHand: 'kurzhantel',
    beide: true,
    posen: [hocke(58, { haende: beide([60, 40]) }), stehen(56, { haende: beide([58, -10]) })],
  },
  'int-bear-crawl': {
    matte: true,
    dauer: 1.4,
    posen: [
      vier(48, { huefte: [48, 60], fuesse: [[34, 86], [24, 86]], zehen: [40, 40], haende: [[82, BODEN + 1], [72, BODEN + 1]] }),
      vier(48, { huefte: [52, 60], fuesse: [[24, 86], [34, 86]], zehen: [40, 40], haende: [[72, BODEN + 1], [82, BODEN + 1]] }),
    ],
  },
  'int-kettlebell-clean-and-press': {
    matte: true,
    inHand: 'kettlebell',
    dauer: 2.6,
    posen: [
      stehen(56, { haende: [[58, 46], [57, 46]] }),
      stehen(56, { haende: [[62, 16], [57, 46]], ellbogen: ['unten', 'unten'] }),
      stehen(56, { haende: [[58, -10], [57, 46]] }),
      stehen(56, { haende: [[62, 16], [57, 46]], ellbogen: ['unten', 'unten'] }),
    ],
  },
  'int-kettlebell-snatch': {
    matte: true,
    inHand: 'kettlebell',
    dauer: 2,
    posen: [
      {
        huefte: [44, 52],
        rumpf: [122, 118],
        fuesse: [
          [56, BODEN],
          [53, BODEN],
        ],
        haende: [
          [56, 64],
          [62, 48],
        ],
      },
      stehen(56, { haende: [[58, -10], [57, 46]] }),
    ],
  },
  'int-kettlebell-high-pull': {
    matte: true,
    inHand: 'kettlebell',
    posen: [
      hocke(58, { huefte: [46, 62], rumpf: gerade(140), haende: beide([62, 70]), ellbogen: ['hinten', 'hinten'] }),
      stehen(56, { haende: beide([64, 16]), ellbogen: ['oben', 'oben'] }),
    ],
  },
  'int-inchworm': {
    matte: true,
    dauer: 3,
    posen: [
      {
        huefte: [52, 47],
        rumpf: [14, 8],
        kopf: 0,
        fuesse: [
          [54, BODEN],
          [52, BODEN],
        ],
        haende: beide([64, BODEN + 1]),
      },
      {
        huefte: [44, 56],
        rumpf: [50, 50],
        fuesse: [
          [30, 88],
          [28, 88],
        ],
        zehen: [40, 40],
        knie: ['oben', 'oben'],
        haende: beide([80, BODEN + 1]),
      },
      stuetz({ haende: beide([92, BODEN + 1]), fuesse: [[22, 85], [22, 85]] }),
      {
        huefte: [44, 56],
        rumpf: [50, 50],
        fuesse: [
          [30, 88],
          [28, 88],
        ],
        zehen: [40, 40],
        knie: ['oben', 'oben'],
        haende: beide([80, BODEN + 1]),
      },
    ],
  },
  'int-ausfallschritte': { matte: true, dauer: 2.4, posen: [stehen(56), ausfall(56, { fuesse: [[78, BODEN], [44, 86]], huefte: [60, 66] })] },
  'int-ausfallschritte-gesprungen': {
    matte: true,
    dauer: 1.6,
    posen: [ausfall(56), sprung(56, { fuesse: [[66, 80], [44, 80]], knie: ['vorne', 'unten'] })],
  },
  'int-wandsitzen': {
    formen: [wand(26)],
    halten: true,
    dauer: 4,
    posen: [
      {
        huefte: [40, 68],
        rumpf: [180, 180],
        fuesse: [
          [62, BODEN],
          [60, BODEN],
        ],
        knie: ['oben', 'oben'],
        haende: beide([52, 66]),
      },
      {
        huefte: [40, 67],
        rumpf: [180, 180],
        fuesse: [
          [62, BODEN],
          [60, BODEN],
        ],
        knie: ['oben', 'oben'],
        haende: beide([52, 65]),
      },
    ],
  },
  'int-sumo-kniebeugen': {
    matte: true,
    inHand: 'kettlebell',
    posen: [stehen(56, { haende: beide([58, 44]) }), hocke(58, { huefte: [48, 72], rumpf: [165, 170], haende: beide([54, 68]) })],
  },
  'int-wadenheben': {
    matte: true,
    dauer: 1.6,
    posen: [stehen(56), stehen(56, { huefte: [56, 42], fuesse: [[58, 86], [55, 86]], zehen: [40, 40], haende: [[59, 42], [57, 42]] })],
  },
  'int-seitliche-ausfallschritte': {
    matte: true,
    dauer: 2.4,
    posen: [
      stehen(56),
      {
        huefte: [50, 66],
        rumpf: [160, 162],
        fuesse: [
          [60, BODEN],
          [56, BODEN],
        ],
        beinKurz: [0.62, 1],
        haende: beide([72, 50]),
      },
    ],
  },
  'int-skater-spruenge': {
    matte: true,
    dauer: 1.4,
    posen: [
      stehen(56, { huefte: [54, 50], rumpf: [160, 160], fuesse: [[58, BODEN], [36, 80]], knie: ['vorne', 'vorne'], haende: [[70, 54], [44, 40]] }),
      stehen(56, { huefte: [54, 50], rumpf: [160, 160], fuesse: [[36, 80], [58, BODEN]], knie: ['vorne', 'vorne'], haende: [[44, 40], [70, 54]] }),
    ],
  },
  'int-knie-liegestuetze': {
    matte: true,
    posen: [
      stuetz({ huefte: [58.9, 76.8], rumpf: [120.6, 120.6], fuesse: [[22, 76], [22, 76]], knie: ['unten', 'unten'], zehen: [300, 300], haende: beide([86, BODEN + 1]) }),
      stuetz({ huefte: [61.2, 82], rumpf: [105.9, 105.9], fuesse: [[22, 76], [22, 76]], knie: ['unten', 'unten'], zehen: [300, 300], haende: beide([86, BODEN + 1]) }),
    ],
  },
  'int-schulterdruecken': { matte: true, inHand: 'kurzhantel', beide: true, posen: druckenStehend(56) },
  'int-rudern-vorgebeugt': rudernSmith('kurzhantel'),
  'int-plank-zu-liegestuetz': {
    matte: true,
    dauer: 2.6,
    posen: [unterarmstuetz(), stuetz({ haende: [[89, BODEN + 1], [100, BODEN + 1]], ellbogen: ['oben', 'unten'] }), stuetz(), stuetz({ haende: [[100, BODEN + 1], [89, BODEN + 1]], ellbogen: ['unten', 'oben'] })],
  },
  'int-renegade-rows': {
    matte: true,
    inHand: 'kurzhantel',
    beide: true,
    posen: [stuetz({ haende: beide([89, 88]), fuesse: [[22, 85], [18, 85]] }), stuetz({ haende: [[76, 72], [87, 88]], ellbogen: ['oben', 'oben'], fuesse: [[22, 85], [18, 85]] })],
  },
  'int-plank': { matte: true, halten: true, dauer: 4, posen: [unterarmstuetz(), unterarmstuetz({ huefte: [60, 79] })] },
  'int-seitstuetz': {
    matte: true,
    halten: true,
    dauer: 4,
    posen: [
      unterarmstuetz({ huefte: [58, 74], rumpf: [106, 106], fuesse: [[16, 88], [18, 88]], zehen: [90, 90], haende: [[96, BODEN + 1], [62, 70]] }),
      unterarmstuetz({ huefte: [58, 72], rumpf: [107, 107], fuesse: [[16, 88], [18, 88]], zehen: [90, 90], haende: [[96, BODEN + 1], [62, 68]] }),
    ],
  },
  'int-crunches': {
    matte: true,
    dauer: 2,
    posen: [ruecken(60, { ...crunchFuesse, haende: beide([24, 80]), ellbogen: ['oben', 'oben'] }), ruecken(60, { ...crunchFuesse, rumpf: [262, 240], kopf: 230, haende: beide([34, 62]), ellbogen: ['oben', 'oben'] })],
  },
  'int-fahrrad-crunches': {
    matte: true,
    dauer: 1.6,
    posen: [
      ruecken(60, { rumpf: [262, 240], kopf: 230, fuesse: [[66, 62], [100, 78]], knie: ['oben', 'oben'], zehen: [150, 150], haende: beide([34, 62]), ellbogen: ['oben', 'oben'] }),
      ruecken(60, { rumpf: [262, 240], kopf: 230, fuesse: [[100, 78], [66, 62]], knie: ['oben', 'oben'], zehen: [150, 150], haende: beide([34, 62]), ellbogen: ['oben', 'oben'] }),
    ],
  },
  'int-beinheben': {
    matte: true,
    posen: [ruecken(60, { fuesse: [[103, 82], [103, 82]], zehen: [160, 160], haende: beide([40, 90]) }), ruecken(60, { fuesse: [[64, 42], [64, 42]], zehen: [180, 180], haende: beide([40, 90]) })],
  },
  'int-flutter-kicks': {
    matte: true,
    dauer: 1,
    posen: [ruecken(60, { fuesse: [[102, 72], [103, 82]], zehen: [150, 160], haende: beide([40, 90]) }), ruecken(60, { fuesse: [[103, 82], [102, 72]], zehen: [160, 150], haende: beide([40, 90]) })],
  },
  'int-hollow-hold': {
    matte: true,
    halten: true,
    dauer: 4,
    posen: [
      ruecken(60, { rumpf: [264, 250], kopf: 240, fuesse: [[101, 74], [101, 74]], zehen: [150, 150], haende: beide([6, 70]) }),
      ruecken(60, { rumpf: [264, 252], kopf: 242, fuesse: [[101, 76], [101, 76]], zehen: [150, 150], haende: beide([6, 72]) }),
    ],
  },
  'int-superman': {
    matte: true,
    posen: [bauch(56, { haende: beide([116, 89]) }), bauch(56, { rumpf: [96, 104], kopf: 110, fuesse: [[14, 78], [14, 78]], haende: beide([114, 72]) })],
  },
  'int-plank-schulterklopfen': {
    matte: true,
    dauer: 1.6,
    posen: [stuetz({ fuesse: [[20, 85], [16, 85]] }), stuetz({ haende: [[84, 66], [89, BODEN + 1]], ellbogen: ['oben', 'oben'], fuesse: [[20, 85], [16, 85]] })],
  },
}

/** Gleiche Bewegung wie eine andere Übung. */
export const INTERVAL_GLEICH: Record<string, string> = {
  'int-kettlebell-swings': 'cla-kettlebell-swing',
  'int-bergsteiger-seitlich': 'int-mountain-climbers',
  'int-kniebeugen': 'cla-kniebeugen-mit-koerpergewicht',
  'int-sprungkniebeugen': 'cla-sprungkniebeugen',
  'int-step-ups': 'cla-step-ups-auf-die-bank',
  'int-glute-bridge': 'cla-glute-bridge',
  'int-goblet-squat-mit-kettlebell': 'cla-goblet-squat',
  'int-kettlebell-goblet-ausfallschritte': 'cla-kettlebell-goblet-ausfallschritt',
  'int-liegestuetze': 'cla-liegestuetz',
  'int-trizeps-dips': 'cla-bankdips',
  'int-pike-push-ups': 'cla-pike-liegestuetz',
  'int-bizepscurls': 'cla-bizeps-curls-mit-kurzhanteln',
  'int-seitheben': 'cla-seitheben-mit-kurzhanteln',
  'int-klimmzuege': 'cla-klimmzuege',
  'int-rudern-unter-der-smith-machine': 'cla-rudern-unter-der-smith-machine',
  'int-dips-an-der-dip-station': 'cla-dips-fuer-den-trizeps',
  'int-dead-bug': 'cla-dead-bug',
  'int-situps-auf-der-situp-bank': 'cla-situps-auf-der-situp-bank',
  'int-bauchroller': 'cla-bauchroller',
  'int-haengendes-knieheben': 'cla-haengendes-knieheben',
  'int-v-ups': 'cla-v-ups',
}
