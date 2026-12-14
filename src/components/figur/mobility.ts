import type { Animation, P, Pose } from './rig'
import { BODEN, bauch, beide, bodensitz, gerade, hocke, kasten, pfosten, reck, rolle, ruecken, stehen, stuetz, vier, wand } from './posen'
import { haengen } from './classic'

// Dehnungen werden gehalten: zwei fast gleiche Posen, langsam (Atmen)
const halten = (a: Pose, b: Pose, extra: Partial<Animation> = {}): Animation => ({ matte: true, halten: true, dauer: 5, posen: [a, b], ...extra })

/** Halber Kniestand: nahes Bein vorne, fernes Knie am Boden. */
const halbknien = (x: number, extra: Partial<Pose> = {}): Pose => ({
  huefte: [x, 66],
  rumpf: gerade(180),
  fuesse: [
    [x + 20, BODEN],
    [x - 22, 88],
  ],
  zehen: [90, 270],
  knie: ['vorne', 'unten'],
  haende: [
    [x + 18, 66],
    [x + 4, 66],
  ],
  ...extra,
})

const kreis = (x: number, n: number, r: number, mitte: P): Pose[] =>
  Array.from({ length: n }, (_, i) => {
    const w = (i / n) * Math.PI * 2
    const h: P = [mitte[0] + Math.sin(w) * r, mitte[1] - Math.cos(w) * r]
    return stehen(x, { haende: beide(h, -1), ellbogen: ['unten', 'unten'] })
  })

export const MOBILITY_ANIM: Record<string, Animation> = {
  // Hüfte
  'mob-hueftbeuger-dehnung': halten(halbknien(50), halbknien(53, { huefte: [53, 68] })),
  'mob-90-90-hueftrotation': {
    matte: true,
    dauer: 4,
    posen: [
      bodensitz(54, { fuesse: [[76, 88], [14, 89]], zehen: [90, 270], knie: ['oben', 'oben'], haende: beide([46, 91]) }),
      bodensitz(54, { rumpf: gerade(150), fuesse: [[76, 88], [14, 89]], zehen: [90, 270], knie: ['oben', 'oben'], haende: beide([74, 91]) }),
    ],
  },
  'mob-taubenhaltung': halten(
    { huefte: [54, 81], rumpf: gerade(170), fuesse: [[64, 89], [10, 89]], zehen: [270, 270], knie: ['vorne', 'unten'], haende: beide([74, BODEN + 1]) },
    { huefte: [54, 82], rumpf: gerade(108), kopf: 100, fuesse: [[64, 89], [10, 89]], zehen: [270, 270], knie: ['vorne', 'unten'], haende: beide([106, BODEN + 1]) },
  ),
  'mob-tiefe-hocke-halten': halten(
    hocke(56, { huefte: [48, 80], rumpf: gerade(165), haende: beide([66, 56]), ellbogen: ['unten', 'unten'], knie: ['vorne', 'vorne'] }),
    hocke(56, { huefte: [48, 81], rumpf: gerade(167), haende: beide([66, 57]), ellbogen: ['unten', 'unten'], knie: ['vorne', 'vorne'] }),
  ),
  'mob-hueftkreisen-im-vierfuessler': {
    matte: true,
    dauer: 3,
    posen: [
      vier(46),
      vier(46, { fuesse: [[40, 66], [24, 88]], zehen: [270, 270], knie: ['unten', 'unten'] }),
      vier(46, { fuesse: [[56, 70], [24, 88]], knie: ['vorne', 'unten'] }),
    ],
  },
  'mob-froschdehnung': {
    matte: true,
    dauer: 4,
    posen: [
      vier(48, { huefte: [48, 68], fuesse: [[26, 88], [26, 88]], haende: beide([86, BODEN + 1]), ellbogen: ['unten', 'unten'], rumpf: gerade(96) }),
      vier(48, { huefte: [40, 72], fuesse: [[26, 88], [26, 88]], knie: ['vorne', 'vorne'], haende: beide([86, BODEN + 1]), ellbogen: ['unten', 'unten'], rumpf: gerade(102) }),
    ],
  },
  'mob-glute-dehnung-liegend': halten(
    ruecken(62, { fuesse: [[84, 66], [84, BODEN]], zehen: [150, 90], knie: ['oben', 'oben'], haende: beide([66, 64]) }),
    ruecken(62, { fuesse: [[78, 56], [80, 76]], zehen: [150, 120], knie: ['oben', 'oben'], haende: beide([68, 58]) }),
  ),
  'mob-couch-stretch': halten(
    { huefte: [48, 66], rumpf: gerade(180), fuesse: [[70, BODEN], [22, 64]], zehen: [90, 200], knie: ['vorne', 'unten'], haende: beide([66, 66]) },
    { huefte: [50, 67], rumpf: gerade(184), fuesse: [[70, BODEN], [22, 64]], zehen: [90, 200], knie: ['vorne', 'unten'], haende: beide([68, 66]) },
    { formen: [kasten(4, 26, 70)], matte: true },
  ),
  'mob-black-roll-gesaess': {
    matte: true,
    formen: [rolle(50, 86)],
    dauer: 3,
    posen: [
      { huefte: [46, 74], rumpf: gerade(200), fuesse: [[80, BODEN], [78, BODEN]], knie: ['oben', 'oben'], haende: beide([28, BODEN + 1]) },
      { huefte: [56, 74], rumpf: gerade(200), fuesse: [[80, BODEN], [78, BODEN]], knie: ['oben', 'oben'], haende: beide([32, BODEN + 1]) },
    ],
  },

  // Schultern
  'mob-armkreisen': { matte: true, dauer: 2.4, posen: kreis(56, 6, 20, [57, 22]) },
  'mob-wandengel': {
    formen: [wand(40)],
    dauer: 3,
    posen: [
      stehen(52, { haende: beide([54, 6]), ellbogen: ['hinten', 'hinten'] }),
      stehen(52, { haende: beide([53, -10]) }),
    ],
  },
  'mob-brustdehnung-am-tuerrahmen': halten(
    stehen(54, { fuesse: [[66, BODEN], [46, BODEN]], haende: [[38, 16], [56, 46]], ellbogen: ['unten', 'unten'] }),
    stehen(56, { rumpf: gerade(174), fuesse: [[66, BODEN], [46, BODEN]], haende: [[38, 16], [58, 46]], ellbogen: ['unten', 'unten'] }),
    { formen: [pfosten(36)] },
  ),
  'mob-faden-einfaedeln': {
    matte: true,
    dauer: 4,
    posen: [vier(46, { haende: [[66, 24], [76, BODEN + 1]] }), vier(46, { rumpf: [96, 84], kopf: 60, haende: [[52, 88], [76, BODEN + 1]], ellbogen: ['oben', 'oben'] })],
  },
  'mob-schulterblatt-liegestuetze': { matte: true, dauer: 2, posen: [stuetz({ fuesse: [[20, 85], [16, 85]] }), stuetz({ huefte: [61.9, 73], fuesse: [[20, 85], [16, 85]] })] },
  'mob-trizeps-dehnung': halten(
    stehen(56, { haende: [[52, 4], [64, -2]], ellbogen: ['oben', 'oben'] }),
    stehen(56, { haende: [[51, 6], [63, -1]], ellbogen: ['oben', 'oben'] }),
  ),
  'mob-querdehnung-schulter': halten(
    stehen(56, { haende: [[72, 24], [64, 24]], ellbogen: ['unten', 'unten'] }),
    stehen(56, { haende: [[70, 24], [62, 24]], ellbogen: ['unten', 'unten'] }),
  ),
  'mob-y-t-w-liegend': {
    matte: true,
    dauer: 4,
    posen: [
      bauch(54, { rumpf: [92, 96], haende: beide([108, 76]) }),
      bauch(54, { rumpf: [92, 96], haende: beide([84, 72]) }),
      bauch(54, { rumpf: [92, 96], haende: beide([72, 78]), ellbogen: ['oben', 'oben'] }),
    ],
  },
  'mob-haengen-an-der-stange': { formen: reck(), halten: true, dauer: 5, posen: [haengen(), haengen({ huefte: [59, 65] })] },
  'mob-black-roll-latissimus': {
    matte: true,
    formen: [rolle(84, 86)],
    dauer: 3,
    posen: [
      bauch(52, { huefte: [52, 84], rumpf: gerade(94), fuesse: [[10, 88], [16, 88]], haende: beide([112, 82]) }),
      bauch(46, { huefte: [46, 84], rumpf: gerade(94), fuesse: [[4, 88], [10, 88]], haende: beide([106, 82]) }),
    ],
  },

  // Wirbelsäule
  'mob-katze-kuh': {
    matte: true,
    dauer: 4,
    posen: [vier(46, { rumpf: [118, 84], kopf: 40 }), vier(46, { rumpf: [84, 110], kopf: 140 })],
  },
  'mob-kindhaltung': halten(
    { huefte: [40, 80], rumpf: gerade(82), kopf: 80, fuesse: [[38, 89], [36, 89]], zehen: [270, 270], knie: ['vorne', 'vorne'], haende: beide([106, BODEN + 1]) },
    { huefte: [40, 81], rumpf: gerade(84), kopf: 82, fuesse: [[38, 89], [36, 89]], zehen: [270, 270], knie: ['vorne', 'vorne'], haende: beide([106, BODEN + 1]) },
  ),
  'mob-kobra': {
    matte: true,
    dauer: 4,
    posen: [bauch(52, { haende: beide([82, BODEN + 1]), ellbogen: ['oben', 'oben'] }), bauch(52, { rumpf: [100, 128], kopf: 140, haende: beide([82, BODEN + 1]) })],
  },
  'mob-rotation-im-sitzen': {
    matte: true,
    dauer: 4,
    posen: [
      bodensitz(52, { fuesse: [[78, BODEN], [94, 88]], zehen: [90, 180], knie: ['oben', 'oben'], haende: [[70, 74], [42, 91]] }),
      bodensitz(52, { fuesse: [[78, BODEN], [94, 88]], zehen: [90, 180], knie: ['oben', 'oben'], haende: [[34, 88], [72, 72]], ellbogen: ['oben', 'oben'] }),
    ],
  },
  'mob-offenes-buch': {
    matte: true,
    dauer: 4,
    posen: [
      ruecken(64, { fuesse: [[86, 76], [86, 80]], zehen: [180, 180], knie: ['oben', 'oben'], haende: [[16, 86], [14, 88]] }),
      ruecken(64, { fuesse: [[86, 76], [86, 80]], zehen: [180, 180], knie: ['oben', 'oben'], haende: [[40, 58], [14, 88]], ellbogen: ['hinten', 'oben'] }),
    ],
  },
  'mob-weltbeste-dehnung': {
    matte: true,
    dauer: 4,
    posen: [
      { huefte: [48, 74], rumpf: gerade(118), fuesse: [[74, BODEN], [10, 86]], zehen: [90, 30], knie: ['vorne', 'oben'], haende: beide([80, BODEN + 1]) },
      { huefte: [48, 74], rumpf: gerade(124), fuesse: [[74, BODEN], [10, 86]], zehen: [90, 30], knie: ['vorne', 'oben'], haende: [[70, 26], [80, BODEN + 1]] },
    ],
  },
  'mob-jefferson-curl-leicht': {
    matte: true,
    dauer: 5,
    inHand: 'kurzhantel',
    posen: [stehen(56, { haende: beide([59, 46]) }), { huefte: [52, 47], rumpf: [70, 25], kopf: 10, fuesse: [[58, BODEN], [55, BODEN]], haende: beide([60, 86]) }],
  },
  'mob-black-roll-brustwirbelsaeule-strecken': {
    matte: true,
    formen: [rolle(44, 86)],
    dauer: 4,
    posen: [
      ruecken(70, { huefte: [70, 86], rumpf: [258, 252], kopf: 250, fuesse: [[90, BODEN], [88, BODEN]], zehen: [90, 90], haende: beide([38, 58]), ellbogen: ['oben', 'oben'] }),
      ruecken(70, { huefte: [70, 86], rumpf: [258, 280], kopf: 290, fuesse: [[90, BODEN], [88, BODEN]], zehen: [90, 90], haende: beide([30, 72]), ellbogen: ['oben', 'oben'] }),
    ],
  },
  'mob-mcgill-curl-up': {
    matte: true,
    dauer: 3,
    posen: [
      ruecken(60, { fuesse: [[80, BODEN], [103, 88]], zehen: [90, 180], haende: beide([56, 90]) }),
      ruecken(60, { rumpf: [270, 262], kopf: 258, fuesse: [[80, BODEN], [103, 88]], zehen: [90, 180], haende: beide([56, 90]) }),
    ],
  },

  // Beine
  'mob-oberschenkel-rueckseite-stehend': halten(
    stehen(50, { rumpf: gerade(135), fuesse: [[76, BODEN], [48, BODEN]], zehen: [160, 90], knie: ['oben', 'vorne'], haende: beide([72, 62]) }),
    stehen(50, { rumpf: gerade(130), fuesse: [[76, BODEN], [48, BODEN]], zehen: [160, 90], knie: ['oben', 'vorne'], haende: beide([74, 66]) }),
  ),
  'mob-quadrizeps-dehnung': halten(
    stehen(56, { fuesse: [[42, 54], [55, BODEN]], zehen: [200, 90], knie: ['unten', 'vorne'], haende: [[44, 52], [60, 46]] }),
    stehen(56, { fuesse: [[42, 53], [55, BODEN]], zehen: [200, 90], knie: ['unten', 'vorne'], haende: [[44, 51], [60, 45]] }),
  ),
  'mob-waden-dehnung-an-der-wand': halten(
    stehen(56, { huefte: [58, 48], rumpf: gerade(155), fuesse: [[34, BODEN], [70, BODEN]], knie: ['vorne', 'vorne'], haende: beide([94, 18]) }),
    stehen(56, { huefte: [60, 49], rumpf: gerade(152), fuesse: [[34, BODEN], [70, BODEN]], knie: ['vorne', 'vorne'], haende: beide([94, 20]) }),
    { formen: [wand(96)] },
  ),
  'mob-herabschauender-hund': halten(
    { huefte: [48, 50], rumpf: gerade(45), fuesse: [[24, 88], [24, 88]], zehen: [40, 40], knie: ['oben', 'oben'], haende: beide([84, BODEN + 1]) },
    { huefte: [46, 49], rumpf: gerade(43), fuesse: [[24, BODEN], [24, BODEN]], zehen: [90, 90], knie: ['oben', 'oben'], haende: beide([84, BODEN + 1]) },
  ),
  'mob-knoechelmobilisation': {
    matte: true,
    formen: [wand(100)],
    dauer: 3,
    posen: [
      halbknien(50, { fuesse: [[74, BODEN], [28, 88]], haende: beide([96, 40]) }),
      halbknien(56, { huefte: [56, 66], fuesse: [[74, BODEN], [28, 88]], haende: beide([96, 40]) }),
    ],
  },
  'mob-adduktoren-dehnung': halten(
    bodensitz(50, { fuesse: [[64, 89], [62, 89]], zehen: [90, 90], knie: ['oben', 'oben'], haende: beide([64, 86]) }),
    bodensitz(50, { rumpf: gerade(150), fuesse: [[64, 89], [62, 89]], zehen: [90, 90], knie: ['oben', 'oben'], haende: beide([66, 88]) }),
  ),
  'mob-halbspagat': halten(
    { huefte: [46, 66], rumpf: gerade(170), fuesse: [[88, 88], [24, 88]], zehen: [170, 270], knie: ['oben', 'unten'], haende: beide([66, BODEN + 1]) },
    { huefte: [46, 66], rumpf: gerade(128), fuesse: [[88, 88], [24, 88]], zehen: [170, 270], knie: ['oben', 'unten'], haende: beide([82, BODEN + 1]) },
  ),
  'mob-pnf-dehnung-oberschenkel-rueckseite': halten(
    ruecken(60, { fuesse: [[88, 52], [103, 88]], zehen: [140, 180], haende: beide([76, 64]) }),
    ruecken(60, { fuesse: [[78, 46], [103, 88]], zehen: [150, 180], haende: beide([70, 58]) }),
  ),
  'mob-pancake-dehnung': halten(
    bodensitz(46, { rumpf: gerade(160), haende: beide([70, 91]) }),
    bodensitz(46, { rumpf: gerade(118), kopf: 110, haende: beide([86, 91]) }),
  ),
  'mob-black-roll-oberschenkel-vorne': {
    matte: true,
    formen: [rolle(40, 86)],
    dauer: 3,
    posen: [
      bauch(50, { huefte: [50, 79], rumpf: gerade(94), fuesse: [[8, 84], [8, 84]], haende: beide([94, BODEN + 1]), ellbogen: ['unten', 'unten'] }),
      bauch(58, { huefte: [58, 79], rumpf: gerade(94), fuesse: [[16, 84], [16, 84]], haende: beide([94, BODEN + 1]), ellbogen: ['unten', 'unten'] }),
    ],
  },
  'mob-black-roll-waden': {
    matte: true,
    formen: [rolle(76, 86)],
    dauer: 3,
    posen: [
      { huefte: [42, 79], rumpf: gerade(215), fuesse: [[86, 79], [84, 79]], zehen: [160, 160], haende: beide([24, BODEN + 1]) },
      { huefte: [52, 79], rumpf: gerade(215), fuesse: [[96, 79], [94, 79]], zehen: [160, 160], haende: beide([34, BODEN + 1]) },
    ],
  },
}

/** Gleiche Bewegung wie eine andere Übung. */
export const MOBILITY_GLEICH: Record<string, string> = {
  'mob-seitlicher-ausfallschritt-halten': 'int-seitliche-ausfallschritte',
  'mob-adduktoren-wippen': 'mob-froschdehnung',
  'mob-bird-dog': 'cla-bird-dog',
  'mob-seitstuetz': 'int-seitstuetz',
  'mob-frosch-hocke': 'mob-tiefe-hocke-halten',
}
