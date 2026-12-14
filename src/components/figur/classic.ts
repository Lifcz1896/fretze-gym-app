import type { Animation, P, Pose } from './rig'
import {
  BODEN,
  ausfall,
  balken,
  bank,
  bauch,
  beide,
  beuge,
  dipStation,
  gerade,
  hocke,
  huefteFuer,
  kasten,
  knien,
  lehne,
  pfosten,
  plus,
  reck,
  ruecken,
  schulter,
  sitzen,
  stehen,
  stuetz,
  stuetzUnten,
  stuhl,
  vier,
} from './posen'

// Liegen auf der Flachbank (Oberkante 68): Rückenlage, Kopf links. Schulter bei (42, 61.75).
const BANK = bank(22, 82, 68)
const aufBank = (extra: Partial<Pose> = {}): Pose => ({
  ...ruecken(70, {
    huefte: [70, 61.75],
    fuesse: [
      [90, BODEN],
      [88, BODEN],
    ],
    zehen: [90, 90],
  }),
  ...extra,
})

// Schrägbank: Rumpf 225 Grad, Hüfte (64, 64)
const SCHRAEG_W = 222
const SCHRAEG_H: P = [64, 63]
const SCHRAEG_S = schulter(SCHRAEG_H, SCHRAEG_W)
const schraeg = (extra: Partial<Pose> = {}): Pose => ({
  huefte: SCHRAEG_H,
  rumpf: gerade(SCHRAEG_W),
  fuesse: [
    [86, BODEN],
    [84, BODEN],
  ],
  knie: ['oben', 'oben'],
  haende: beide(plus(SCHRAEG_S, [4, -26])),
  ellbogen: ['unten', 'unten'],
  ...extra,
})
const SCHRAEGBANK = stuhl(SCHRAEG_H, SCHRAEG_W)

// Sitzen auf einer Bank mit senkrechter Lehne (Schulterdrücken)
const SITZ_H: P = [52, 66.5]
const SITZBANK = stuhl(SITZ_H, 180)
const sitzend = (extra: Partial<Pose> = {}): Pose => sitzen(52, 72, extra)
const SITZ_S: P = [52, 38.5]

// Einarmiges Rudern: Knie und Hand auf der Bank, Rumpf waagrecht
const RUDERBANK = bank(22, 86, 73)
const rudernBank = (hand: P, extra: Partial<Pose> = {}): Pose => ({
  huefte: [46, 47],
  rumpf: gerade(95),
  fuesse: [
    [44, BODEN],
    [26, 69],
  ],
  zehen: [90, 270],
  knie: ['vorne', 'unten'],
  haende: [hand, [77, 71]],
  ...extra,
})

// Hängen an der Klimmzugstange
export const haengen = (extra: Partial<Pose> = {}): Pose => ({
  huefte: [59, 66],
  rumpf: gerade(180),
  fuesse: [
    [52, 92],
    [50, 92],
  ],
  haende: beide([61, 11]),
  ellbogen: ['vorne', 'vorne'],
  zehen: [40, 40],
  ...extra,
})
const oben = (extra: Partial<Pose> = {}): Pose =>
  haengen({
    huefte: [58, 47],
    rumpf: [180, 182],
    fuesse: [
      [52, 74],
      [50, 74],
    ],
    ...extra,
  })

// Situp-Bank: abfallend, Kopf unten links, Füsse oben eingehakt
export const SITUP: Animation['formen'] = [
  balken([20, 83], [96, 60], 5),
  { linie: [30, 83, 30, 92.5] },
  { linie: [88, 65, 88, 92.5] },
  { kreis: [93, 52, 3.5] },
]
export const situpLage = (w: number, extra: Partial<Pose> = {}): Pose => ({
  huefte: [62, 64.5],
  rumpf: gerade(w),
  fuesse: [
    [90, 51],
    [88, 51],
  ],
  zehen: [100, 100],
  knie: ['oben', 'oben'],
  haende: beide(plus(schulter([62, 64.5], w), [6, 4])),
  ellbogen: ['unten', 'unten'],
  ...extra,
})

// Dips: Holm auf Höhe 50, Hände darauf
const dip = (s: P, w: number, extra: Partial<Pose> = {}): Pose => {
  const h = huefteFuer(s, w)
  return {
    huefte: h,
    rumpf: gerade(w),
    fuesse: [plus(h, [-16, 24]), plus(h, [-18, 24])],
    knie: ['vorne', 'vorne'],
    zehen: [20, 20],
    haende: beide([62, 38]),
    ellbogen: ['hinten', 'hinten'],
    ...extra,
  }
}

// Beinpresse 45 Grad
const PRESSE_H: P = [42, 70]
const PRESSE_W = 240
const presse = (fuss: P, extra: Partial<Pose> = {}): Pose => ({
  huefte: PRESSE_H,
  rumpf: gerade(PRESSE_W),
  fuesse: [fuss, plus(fuss, [-2, 0])],
  zehen: [60, 60],
  knie: ['oben', 'oben'],
  haende: beide([46, 72]),
  ...extra,
})
const PRESSE: Animation['formen'] = [{ linie: [56, 76, 112, 16] }, ...stuhl(PRESSE_H, PRESSE_W).slice(1)]

// Hip Thrust: Schultern auf der Bank, Füsse am Boden
const thrust = (h: P, w: number, extra: Partial<Pose> = {}): Pose => {
  const h2 = h
  return {
    huefte: h2,
    rumpf: gerade(w),
    kopf: 250,
    fuesse: [
      [84, BODEN],
      [82, BODEN],
    ],
    knie: ['oben', 'oben'],
    haende: beide(plus(h2, [2, -7])),
    ellbogen: ['oben', 'oben'],
    ...extra,
  }
}
const THRUST_BANK = bank(8, 40, 64)

export const stehenKH = (x: number, extra: Partial<Pose> = {}) => stehen(x, { haende: beide([x + 2, 47]), ...extra })

export const curl = (extra: Partial<Pose> = {}): [Pose, Pose] => [
  stehen(56, { haende: beide([58, 46]), ellbogen: ['hinten', 'hinten'], ...extra }),
  stehen(56, { haende: beide([65, 24]), ellbogen: ['unten', 'unten'], ...extra }),
]

export const druckenStehend = (x: number): [Pose, Pose] => [
  stehen(x, { haende: beide([x + 5, 15]), ellbogen: ['unten', 'unten'] }),
  stehen(x, { haende: beide([x + 2, -10]), ellbogen: ['unten', 'unten'] }),
]

const liegestuetzFuesseBank = (): [Pose, Pose] => {
  const fuss: P = [12, 66]
  const a = (s: P): Pose => {
    const d: P = [s[0] - fuss[0], s[1] - fuss[1]]
    const l = Math.hypot(d[0], d[1])
    const w = (Math.atan2(d[0], d[1]) * 180) / Math.PI
    const h = plus(fuss, [(d[0] / l) * (l - 28), (d[1] / l) * (l - 28)])
    return stuetz({ huefte: h, rumpf: gerade(w < 0 ? w + 360 : w), fuesse: [fuss, fuss] })
  }
  return [a([86, 63]), a([86, 77])]
}

export const rudernSmith = (teil: 'scheibe' | 'kurzhantel'): Animation => ({
  inHand: teil,
  beide: teil === 'kurzhantel',
  smith: teil === 'scheibe',
  matte: teil === 'kurzhantel',
  posen: [
    beuge(56, { huefte: [48, 50], rumpf: gerade(125), haende: beide([73, 63]), knie: ['vorne', 'vorne'] }),
    beuge(56, { huefte: [48, 50], rumpf: gerade(125), haende: beide([64, 46]), ellbogen: ['oben', 'oben'] }),
  ],
})

// Umgekehrtes Rudern unter der Smith Machine: Fersen am Boden, Kopf links
export const unterSmith = (): Animation => {
  const ferse: P = [112, 89]
  const p = (s: P): Pose => {
    const d: P = [s[0] - ferse[0], s[1] - ferse[1]]
    const l = Math.hypot(d[0], d[1])
    const u: P = [d[0] / l, d[1] / l]
    const h = plus(ferse, [u[0] * 44, u[1] * 44])
    const w = (Math.atan2(u[0], u[1]) * 180) / Math.PI
    return {
      huefte: h,
      rumpf: gerade(w < 0 ? w + 360 : w),
      kopf: (w < 0 ? w + 360 : w) + 10,
      fuesse: [ferse, ferse],
      zehen: [160, 160],
      knie: ['oben', 'oben'],
      haende: beide([46, 40]),
      ellbogen: ['unten', 'unten'],
    }
  }
  return { inHand: 'scheibe', smith: true, posen: [p([46, 68]), p([46, 49])] }
}

export const kniebeugeSmith: [Pose, Pose] = [
  stehen(56, { haende: beide([58, 16]), ellbogen: ['unten', 'unten'] }),
  hocke(58, { haende: beide([55, 44]), ellbogen: ['unten', 'unten'] }),
]

export const CLASSIC_ANIM: Record<string, Animation> = {
  // Brust
  'cla-bankdruecken-an-der-smith-machine': {
    formen: BANK,
    inHand: 'scheibe',
    smith: true,
    posen: [aufBank({ haende: beide([43, 34]), ellbogen: ['unten', 'unten'] }), aufBank({ haende: beide([45, 50]), ellbogen: ['unten', 'unten'] })],
  },
  'cla-kurzhantel-bankdruecken': {
    formen: BANK,
    inHand: 'kurzhantel',
    beide: true,
    posen: [aufBank({ haende: beide([43, 34]), ellbogen: ['unten', 'unten'] }), aufBank({ haende: beide([45, 52]), ellbogen: ['unten', 'unten'] })],
  },
  'cla-schraegbankdruecken-mit-kurzhanteln': {
    formen: SCHRAEGBANK,
    inHand: 'kurzhantel',
    beide: true,
    posen: [schraeg(), schraeg({ haende: beide(plus(SCHRAEG_S, [8, -6])) })],
  },
  'cla-schraegbankdruecken-an-der-smith-machine': {
    formen: SCHRAEGBANK,
    inHand: 'scheibe',
    smith: true,
    posen: [schraeg({ haende: beide(plus(SCHRAEG_S, [2, -27])) }), schraeg({ haende: beide(plus(SCHRAEG_S, [2, -8])) })],
  },
  'cla-kurzhantel-fliegende': {
    formen: BANK,
    inHand: 'kurzhantel',
    beide: true,
    posen: [aufBank({ haende: beide([43, 34]), ellbogen: ['oben', 'oben'] }), aufBank({ haende: beide([38, 58]), ellbogen: ['hinten', 'hinten'] })],
  },
  'cla-kurzhantel-pullover': {
    formen: BANK,
    inHand: 'kurzhantel',
    posen: [aufBank({ haende: beide([42, 34], 0) }), aufBank({ haende: beide([16, 52], 0), ellbogen: ['oben', 'oben'] })],
  },
  'cla-kabel-crossover': {
    kabel: { von: [26, 0] },
    inHand: 'griff',
    posen: [
      stehen(58, {
        rumpf: gerade(168),
        fuesse: [
          [70, BODEN],
          [48, BODEN],
        ],
        haende: beide([54, 18]),
        ellbogen: ['unten', 'unten'],
      }),
      stehen(58, {
        rumpf: gerade(168),
        fuesse: [
          [70, BODEN],
          [48, BODEN],
        ],
        haende: beide([80, 40]),
        ellbogen: ['unten', 'unten'],
      }),
    ],
  },
  'cla-dips-fuer-die-brust': { formen: dipStation(40), posen: [dip([57, 10], 165), dip([51, 26], 160)] },
  'cla-dips-fuer-den-trizeps': { formen: dipStation(40), posen: [dip([60, 10], 178), dip([58, 25], 176)] },
  'cla-liegestuetz': { matte: true, posen: [stuetz(), stuetzUnten()] },
  'cla-liegestuetz-mit-fuessen-auf-der-bank': { formen: [kasten(2, 26, 70)], posen: liegestuetzFuesseBank() },

  // Rücken
  'cla-klimmzuege': { formen: reck(), posen: [haengen(), oben()] },
  'cla-latzug-am-kabel': {
    matte: true,
    kabel: { von: [62, -12] },
    inHand: 'griff',
    posen: [
      knien(54, { rumpf: gerade(188), haende: beide([58, 10]), ellbogen: ['vorne', 'vorne'] }),
      knien(54, { rumpf: gerade(194), haende: beide([58, 30]), ellbogen: ['hinten', 'hinten'] }),
    ],
  },
  'cla-rudern-am-kabel': {
    kabel: { von: [110, 80] },
    inHand: 'griff',
    posen: [
      stehen(52, {
        huefte: [48, 52],
        rumpf: gerade(160),
        fuesse: [
          [56, BODEN],
          [53, BODEN],
        ],
        haende: beide([82, 36]),
      }),
      stehen(52, {
        huefte: [48, 52],
        rumpf: gerade(172),
        fuesse: [
          [56, BODEN],
          [53, BODEN],
        ],
        haende: beide([60, 44]),
        ellbogen: ['hinten', 'hinten'],
      }),
    ],
  },
  'cla-kurzhantel-rudern-einarmig': { formen: RUDERBANK, inHand: 'kurzhantel', posen: [rudernBank([75, 72]), rudernBank([62, 51], { ellbogen: ['oben', 'oben'] })] },
  'cla-kettlebell-rudern': { formen: RUDERBANK, inHand: 'kettlebell', posen: [rudernBank([75, 66]), rudernBank([64, 46], { ellbogen: ['oben', 'oben'] })] },
  'cla-vorgebeugtes-rudern-an-der-smith-machine': rudernSmith('scheibe'),
  'cla-rudern-unter-der-smith-machine': unterSmith(),
  'cla-ueberzuege-am-kabel': {
    kabel: { von: [104, -10] },
    inHand: 'griff',
    posen: [stehen(54, { rumpf: gerade(160), haende: beide([84, 2]) }), stehen(54, { rumpf: gerade(160), haende: beide([66, 44]) })],
  },
  'cla-kettlebell-kreuzheben': {
    matte: true,
    inHand: 'kettlebell',
    posen: [
      hocke(58, { huefte: [44, 64], rumpf: gerade(132), haende: beide([66, 78]), ellbogen: ['hinten', 'hinten'] }),
      stehen(56, { haende: beide([60, 46]) }),
    ],
  },
  'cla-shrugs-mit-kurzhanteln': { inHand: 'kurzhantel', beide: true, matte: true, posen: [stehenKH(56), stehenKH(56, { hoch: 4, haende: beide([58, 43]) })] },

  // Schultern
  'cla-schulterdruecken-mit-kurzhanteln': {
    formen: SITZBANK,
    inHand: 'kurzhantel',
    beide: true,
    posen: [
      sitzend({ haende: beide(plus(SITZ_S, [6, -3])), ellbogen: ['unten', 'unten'] }),
      sitzend({ haende: beide(plus(SITZ_S, [3, -28])), ellbogen: ['unten', 'unten'] }),
    ],
  },
  'cla-schulterdruecken-an-der-smith-machine': {
    formen: SITZBANK,
    inHand: 'scheibe',
    smith: true,
    posen: [
      sitzend({ haende: beide(plus(SITZ_S, [6, -6])), ellbogen: ['unten', 'unten'] }),
      sitzend({ haende: beide(plus(SITZ_S, [6, -28])), ellbogen: ['unten', 'unten'] }),
    ],
  },
  'cla-arnold-press': {
    formen: SITZBANK,
    inHand: 'kurzhantel',
    beide: true,
    posen: [
      sitzend({ haende: beide(plus(SITZ_S, [10, -8])), ellbogen: ['unten', 'unten'] }),
      sitzend({ haende: beide(plus(SITZ_S, [3, -28])), ellbogen: ['unten', 'unten'] }),
    ],
  },
  'cla-seitheben-mit-kurzhanteln': {
    matte: true,
    inHand: 'kurzhantel',
    beide: true,
    posen: [stehenKH(56), stehen(56, { haende: beide([70, 22]), ellbogen: ['unten', 'unten'] })],
  },
  'cla-seitheben-am-kabel': {
    kabel: { von: [28, 86] },
    inHand: 'griff',
    posen: [stehen(56, { haende: beide([58, 46]) }), stehen(56, { haende: beide([70, 22]), ellbogen: ['unten', 'unten'] })],
  },
  'cla-frontheben-mit-kurzhanteln': {
    matte: true,
    inHand: 'kurzhantel',
    beide: true,
    posen: [stehenKH(56), stehen(56, { haende: beide([84, 17]) })],
  },
  'cla-face-pulls': {
    kabel: { von: [110, 14] },
    inHand: 'griff',
    posen: [
      stehen(54, {
        fuesse: [
          [64, BODEN],
          [44, BODEN],
        ],
        haende: beide([82, 18]),
      }),
      stehen(54, {
        fuesse: [
          [64, BODEN],
          [44, BODEN],
        ],
        haende: beide([64, 8]),
        ellbogen: ['oben', 'oben'],
      }),
    ],
  },
  'cla-reverse-flys-auf-der-schraegbank': {
    formen: [lehne([52, 58], 140, 36), { linie: [44, 70, 44, 92.5] }],
    inHand: 'kurzhantel',
    beide: true,
    posen: [
      {
        huefte: [50, 56],
        rumpf: gerade(140),
        fuesse: [
          [40, BODEN],
          [38, BODEN],
        ],
        knie: ['vorne', 'vorne'],
        haende: beide([70, 62]),
      },
      {
        huefte: [50, 56],
        rumpf: gerade(140),
        fuesse: [
          [40, BODEN],
          [38, BODEN],
        ],
        knie: ['vorne', 'vorne'],
        haende: beide([66, 40]),
        ellbogen: ['oben', 'oben'],
      },
    ],
  },
  'cla-kettlebell-schulterdruecken-einarmig': {
    matte: true,
    inHand: 'kettlebell',
    posen: [
      stehen(56, { haende: [[62, 14], [57, 46]], ellbogen: ['unten', 'unten'] }),
      stehen(56, { haende: [[58, -10], [57, 46]], ellbogen: ['unten', 'unten'] }),
    ],
  },
  'cla-pike-liegestuetz': {
    matte: true,
    posen: [
      {
        huefte: [48, 50],
        rumpf: gerade(45),
        fuesse: [
          [24, 88],
          [24, 88],
        ],
        zehen: [40, 40],
        knie: ['oben', 'oben'],
        haende: beide([80, BODEN + 1]),
        ellbogen: ['hinten', 'hinten'],
      },
      {
        huefte: [50, 57],
        rumpf: gerade(50),
        fuesse: [
          [24, 88],
          [24, 88],
        ],
        zehen: [40, 40],
        knie: ['oben', 'oben'],
        haende: beide([80, BODEN + 1]),
        ellbogen: ['hinten', 'hinten'],
      },
    ],
  },
  'cla-kettlebell-halo': {
    matte: true,
    inHand: 'kettlebell',
    posen: [
      stehen(56, { haende: beide([66, 4]), ellbogen: ['unten', 'unten'] }),
      stehen(56, { haende: beide([58, -6]), ellbogen: ['vorne', 'vorne'] }),
      stehen(56, { haende: beide([46, 2]), ellbogen: ['oben', 'oben'] }),
      stehen(56, { haende: beide([60, -4]), ellbogen: ['vorne', 'vorne'] }),
    ],
  },

  // Arme
  'cla-bizeps-curls-mit-kurzhanteln': { matte: true, inHand: 'kurzhantel', beide: true, posen: curl() },
  'cla-bizeps-curls-am-kabel': { kabel: { von: [96, 86] }, inHand: 'griff', posen: curl() },
  'cla-trizepsdruecken-am-kabel': {
    kabel: { von: [76, -12] },
    inHand: 'griff',
    posen: [
      stehen(54, { rumpf: gerade(172), haende: beide([68, 26]), ellbogen: ['unten', 'unten'] }),
      stehen(54, { rumpf: gerade(172), haende: beide([62, 46]) }),
    ],
  },
  'cla-trizeps-ueberkopfstrecken-am-kabel': {
    kabel: { von: [22, 30] },
    inHand: 'griff',
    posen: [
      stehen(56, {
        rumpf: gerade(160),
        fuesse: [
          [72, BODEN],
          [48, BODEN],
        ],
        haende: beide([56, 6]),
        ellbogen: ['oben', 'oben'],
      }),
      stehen(56, {
        rumpf: gerade(160),
        fuesse: [
          [72, BODEN],
          [48, BODEN],
        ],
        haende: beide([86, -2]),
      }),
    ],
  },
  'cla-konzentrations-curls': {
    formen: bank(30, 70, 72),
    inHand: 'kurzhantel',
    posen: [
      sitzen(48, 72, { rumpf: gerade(150), haende: [[70, 86], [64, 70]], fuesse: [[74, BODEN], [70, BODEN]] }),
      sitzen(48, 72, { rumpf: gerade(150), haende: [[68, 56], [64, 70]], ellbogen: ['unten', 'unten'], fuesse: [[74, BODEN], [70, BODEN]] }),
    ],
  },
  'cla-schraegbank-curls': {
    formen: SCHRAEGBANK,
    inHand: 'kurzhantel',
    beide: true,
    posen: [schraeg({ haende: beide(plus(SCHRAEG_S, [1, 28])), ellbogen: ['hinten', 'hinten'] }), schraeg({ haende: beide(plus(SCHRAEG_S, [12, 8])) })],
  },
  'cla-trizeps-kickbacks': {
    formen: RUDERBANK,
    inHand: 'kurzhantel',
    posen: [rudernBank([62, 60], { ellbogen: ['oben', 'oben'] }), rudernBank([46, 46])],
  },
  'cla-bankdips': {
    formen: [kasten(8, 32, 66)],
    posen: [
      {
        huefte: [38, 64],
        rumpf: gerade(180),
        fuesse: [
          [84, BODEN],
          [82, BODEN],
        ],
        knie: ['oben', 'oben'],
        haende: beide([32, 64]),
      },
      {
        huefte: [38, 79],
        rumpf: gerade(180),
        fuesse: [
          [84, BODEN],
          [82, BODEN],
        ],
        knie: ['oben', 'oben'],
        haende: beide([32, 64]),
        ellbogen: ['hinten', 'hinten'],
      },
    ],
  },
  'cla-trizepsdruecken-liegend-mit-kurzhanteln': {
    formen: BANK,
    inHand: 'kurzhantel',
    beide: true,
    posen: [aufBank({ haende: beide([43, 34]) }), aufBank({ haende: beide([30, 44]), ellbogen: ['oben', 'oben'] })],
  },

  // Beine
  'cla-beinpresse': { formen: PRESSE, amFuss: { teil: 'platte', versatz: [3, -3] }, posen: [presse([66, 52]), presse([78, 38])] },
  'cla-wadenheben-an-der-beinpresse': {
    formen: PRESSE,
    amFuss: { teil: 'platte', versatz: [3, -3] },
    posen: [presse([78, 38], { zehen: [70, 70] }), presse([80, 36], { zehen: [30, 30] })],
  },
  'cla-beinstrecker': {
    formen: stuhl([50, 62], 186),
    amFuss: { teil: 'polster', versatz: [4, -3] },
    posen: [
      sitzen(50, 67.5, { rumpf: gerade(186), fuesse: [[74, 86], [72, 86]], haende: beide([54, 66]) }),
      sitzen(50, 67.5, { rumpf: gerade(186), fuesse: [[94, 64], [92, 64]], haende: beide([54, 66]) }),
    ],
  },
  'cla-beinbeuger': {
    formen: bank(30, 100, 68),
    amFuss: { teil: 'polster', versatz: [-1, -5] },
    posen: [
      bauch(60, { huefte: [60, 61.75], fuesse: [[18, 63], [18, 63]], haende: beide([92, 70]) }),
      bauch(60, { huefte: [60, 61.75], fuesse: [[40, 40], [40, 40]], zehen: [200, 200], haende: beide([92, 70]) }),
    ],
  },
  'cla-kniebeugen-an-der-smith-machine': { inHand: 'scheibe', smith: true, posen: kniebeugeSmith },
  'cla-kniebeugen-mit-koerpergewicht': {
    matte: true,
    posen: [stehen(56, { haende: beide([60, 46]) }), hocke(58, { haende: beide([84, 42]), ellbogen: ['hinten', 'hinten'] })],
  },
  'cla-sprungkniebeugen': {
    matte: true,
    dauer: 1.6,
    posen: [
      hocke(58, { haende: beide([70, 70]), ellbogen: ['hinten', 'hinten'] }),
      stehen(56, {
        huefte: [56, 36],
        fuesse: [
          [58, 80],
          [55, 80],
        ],
        zehen: [40, 40],
        haende: beide([62, -6]),
      }),
    ],
  },
  'cla-ausfallschritte-mit-kurzhanteln': {
    matte: true,
    inHand: 'kurzhantel',
    beide: true,
    dauer: 2.6,
    posen: [stehenKH(56), ausfall(56)],
  },
  'cla-ausfallschritte-an-der-smith-machine': {
    inHand: 'scheibe',
    smith: true,
    dauer: 2.6,
    posen: [stehen(56, { haende: beide([58, 16]), ellbogen: ['unten', 'unten'] }), ausfall(56, { haende: beide([50, 36]), ellbogen: ['unten', 'unten'] })],
  },
  'cla-kettlebell-goblet-ausfallschritt': {
    matte: true,
    inHand: 'kettlebell',
    dauer: 2.6,
    posen: [stehen(56, { haende: beide([64, 28]), ellbogen: ['unten', 'unten'] }), ausfall(56, { haende: beide([56, 48]), ellbogen: ['unten', 'unten'] })],
  },
  'cla-rueckwaerts-ausfallschritte': { matte: true, dauer: 2.6, posen: [stehen(56), ausfall(56)] },
  'cla-goblet-squat': {
    inHand: 'kettlebell',
    matte: true,
    posen: [stehen(56, { haende: beide([64, 28]), ellbogen: ['unten', 'unten'] }), hocke(58, { haende: beide([64, 50]) })],
  },
  'cla-bulgarian-split-squat': {
    formen: [kasten(8, 30, 70)],
    inHand: 'kurzhantel',
    beide: true,
    posen: [
      stehen(50, {
        fuesse: [
          [64, BODEN],
          [26, 66],
        ],
        zehen: [90, 230],
        knie: ['vorne', 'unten'],
        haende: beide([52, 72]),
      }),
      stehen(50, {
        huefte: [46, 64],
        fuesse: [
          [64, BODEN],
          [26, 66],
        ],
        zehen: [90, 230],
        knie: ['vorne', 'unten'],
        haende: beide([48, 92]),
      }),
    ],
  },
  'cla-step-ups-auf-die-bank': {
    formen: [kasten(62, 96, 78)],
    inHand: 'kurzhantel',
    beide: true,
    posen: [
      stehen(46, { fuesse: [[72, 75.5], [45, BODEN]], haende: beide([48, 74]) }),
      stehen(70, {
        huefte: [70, 31.5],
        fuesse: [
          [72, 75.5],
          [58, 70],
        ],
        knie: ['vorne', 'vorne'],
        zehen: [90, 30],
        haende: beide([72, 59]),
      }),
    ],
  },
  'cla-wadenheben-an-der-smith-machine': {
    inHand: 'scheibe',
    smith: true,
    posen: [
      stehen(56, { haende: beide([58, 16]), ellbogen: ['unten', 'unten'] }),
      stehen(56, {
        huefte: [56, 42],
        fuesse: [
          [58, 86],
          [55, 86],
        ],
        zehen: [40, 40],
        haende: beide([58, 12]),
        ellbogen: ['unten', 'unten'],
      }),
    ],
  },
  'cla-pistol-squat-mit-halt': {
    formen: [pfosten(94)],
    posen: [
      stehen(56, {
        fuesse: [
          [62, 82],
          [55, BODEN],
        ],
        knie: ['vorne', 'vorne'],
        haende: beide([92, 30]),
      }),
      {
        huefte: [42, 76],
        rumpf: gerade(150),
        fuesse: [
          [86, 80],
          [55, BODEN],
        ],
        zehen: [150, 90],
        knie: ['oben', 'vorne'],
        haende: beide([92, 46]),
      },
    ],
  },

  // Gesäss
  'cla-hip-thrust-an-der-smith-machine': {
    formen: THRUST_BANK,
    inHand: 'scheibe',
    smith: true,
    posen: [thrust([60, 80], 236), thrust([64, 58.5], 268)],
  },
  'cla-hip-thrust-auf-der-bank': {
    formen: THRUST_BANK,
    matte: true,
    inHand: 'kurzhantel',
    posen: [thrust([60, 80], 236), thrust([64, 58.5], 268)],
  },
  'cla-glute-bridge': {
    matte: true,
    posen: [
      ruecken(60, { fuesse: [[80, BODEN], [78, BODEN]], zehen: [90, 90], haende: beide([44, 90]) }),
      ruecken(60, { huefte: [58, 70], rumpf: gerade(300), fuesse: [[80, BODEN], [78, BODEN]], zehen: [90, 90], haende: beide([44, 90]) }),
    ],
  },
  'cla-glute-bridge-einbeinig': {
    matte: true,
    posen: [
      ruecken(60, { fuesse: [[98, 72], [78, BODEN]], zehen: [130, 90], haende: beide([44, 90]) }),
      ruecken(60, { huefte: [58, 70], rumpf: gerade(300), fuesse: [[96, 54], [78, BODEN]], zehen: [130, 90], haende: beide([44, 90]) }),
    ],
  },
  'cla-rumaenisches-kreuzheben-mit-kurzhanteln': {
    matte: true,
    inHand: 'kurzhantel',
    beide: true,
    posen: [stehenKH(56), beuge(56, { haende: beide([72, 68]) })],
  },
  'cla-rumaenisches-kreuzheben-einbeinig': {
    matte: true,
    inHand: 'kettlebell',
    posen: [
      stehen(54, { haende: [[57, 46], [55, 46]] }),
      {
        huefte: [50, 48],
        rumpf: gerade(96),
        fuesse: [
          [10, 54],
          [52, BODEN],
        ],
        zehen: [0, 90],
        haende: [
          [79, 72],
          [77, 72],
        ],
      },
    ],
  },
  'cla-kettlebell-swing': {
    inHand: 'kettlebell',
    matte: true,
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
  'cla-pull-through-am-kabel': {
    kabel: { von: [10, 86] },
    inHand: 'griff',
    posen: [beuge(56, { haende: beide([54, 66]), knie: ['vorne', 'vorne'] }), stehen(56, { haende: beide([62, 52]) })],
  },
  'cla-kickbacks-am-kabel': {
    kabel: { von: [108, 88], an: 'fuss' },
    formen: [pfosten(90)],
    posen: [
      stehen(56, { rumpf: gerade(160), fuesse: [[58, 84], [55, BODEN]], knie: ['vorne', 'vorne'], haende: beide([88, 40]) }),
      stehen(56, { rumpf: gerade(160), fuesse: [[22, 66], [55, BODEN]], zehen: [20, 90], haende: beide([88, 40]) }),
    ],
  },
  'cla-kabel-abduktion-stehend': {
    kabel: { von: [100, 88], an: 'fuss' },
    formen: [pfosten(84)],
    posen: [
      stehen(56, { haende: beide([82, 40]) }),
      stehen(56, { fuesse: [[74, 82], [55, BODEN]], haende: beide([82, 40]) }),
    ],
  },

  // Core
  'cla-situps-auf-der-situp-bank': { formen: SITUP, posen: [situpLage(292), situpLage(172)] },
  'cla-reverse-crunch-auf-der-situp-bank': {
    formen: SITUP,
    posen: [
      situpLage(292, { fuesse: [[104, 50], [104, 50]], haende: beide([28, 86]), ellbogen: ['oben', 'oben'] }),
      situpLage(292, { huefte: [60, 60], fuesse: [[66, 36], [66, 36]], zehen: [140, 140], haende: beide([28, 86]), ellbogen: ['oben', 'oben'] }),
    ],
  },
  'cla-bauchroller': {
    matte: true,
    inHand: 'rolle',
    posen: [
      knien(42, { huefte: [42, 66], rumpf: gerade(145), haende: beide([66, 86]) }),
      knien(42, { huefte: [54, 76], rumpf: gerade(100), fuesse: [[20, 88], [20, 88]], haende: beide([104, 86]) }),
    ],
  },
  'cla-bauchroller-stehend': {
    matte: true,
    inHand: 'rolle',
    posen: [
      {
        huefte: [44, 48],
        rumpf: gerade(30),
        fuesse: [
          [40, 90],
          [38, 90],
        ],
        haende: beide([66, 86]),
      },
      {
        huefte: [52, 70],
        rumpf: gerade(97),
        fuesse: [
          [16, 90],
          [14, 90],
        ],
        zehen: [40, 40],
        haende: beide([108, 86]),
      },
    ],
  },
  'cla-haengendes-knieheben': {
    formen: reck(),
    posen: [haengen(), haengen({ fuesse: [[66, 76], [64, 76]], knie: ['oben', 'oben'], zehen: [60, 60] })],
  },
  'cla-haengendes-beinheben': {
    formen: reck(),
    posen: [haengen(), haengen({ fuesse: [[102, 64], [100, 64]], knie: ['oben', 'oben'], zehen: [150, 150] })],
  },
  'cla-toes-to-bar': {
    formen: reck(),
    posen: [haengen(), haengen({ huefte: [54, 48], rumpf: gerade(196), fuesse: [[66, 10], [64, 10]], knie: ['oben', 'oben'], zehen: [150, 150] })],
  },
  'cla-scheibenwischer-haengend': {
    formen: reck(),
    posen: [
      haengen({ fuesse: [[100, 58], [100, 58]], knie: ['oben', 'oben'], zehen: [150, 150] }),
      haengen({ fuesse: [[96, 72], [96, 72]], knie: ['oben', 'oben'], zehen: [150, 150], rumpf: gerade(186) }),
    ],
  },
  'cla-kabel-crunch': {
    matte: true,
    kabel: { von: [76, -12] },
    inHand: 'griff',
    posen: [
      knien(52, { rumpf: gerade(165), haende: beide([62, 14]), ellbogen: ['unten', 'unten'] }),
      knien(52, { rumpf: [120, 70], kopf: 60, haende: beide([76, 54]), ellbogen: ['unten', 'unten'] }),
    ],
  },
  'cla-pallof-press': {
    kabel: { von: [100, 36] },
    inHand: 'griff',
    posen: [
      stehen(54, { huefte: [54, 50], fuesse: [[64, BODEN], [44, BODEN]], haende: beide([64, 34]), ellbogen: ['unten', 'unten'] }),
      stehen(54, { huefte: [54, 50], fuesse: [[64, BODEN], [44, BODEN]], haende: beide([82, 30]) }),
    ],
  },
  'cla-russian-twist-mit-kettlebell': {
    matte: true,
    inHand: 'kettlebell',
    posen: [
      {
        huefte: [56, 87],
        rumpf: gerade(215),
        fuesse: [
          [86, 74],
          [84, 74],
        ],
        knie: ['oben', 'oben'],
        haende: beide([52, 64]),
        ellbogen: ['unten', 'unten'],
      },
      {
        huefte: [56, 87],
        rumpf: gerade(215),
        fuesse: [
          [86, 74],
          [84, 74],
        ],
        knie: ['oben', 'oben'],
        haende: beide([64, 72]),
        ellbogen: ['unten', 'unten'],
      },
    ],
  },
  'cla-beinheben-auf-der-bank': {
    formen: BANK,
    posen: [
      aufBank({ fuesse: [[112, 60], [112, 60]], zehen: [160, 160], haende: beide([24, 66]), ellbogen: ['oben', 'oben'] }),
      aufBank({ fuesse: [[74, 18], [74, 18]], zehen: [180, 180], haende: beide([24, 66]), ellbogen: ['oben', 'oben'] }),
    ],
  },
  'cla-v-ups': {
    matte: true,
    posen: [
      ruecken(60, { haende: beide([6, 86]) }),
      {
        huefte: [60, 86],
        rumpf: gerade(222),
        fuesse: [
          [90, 54],
          [90, 54],
        ],
        zehen: [150, 150],
        haende: beide([84, 52]),
      },
    ],
  },
  'cla-dead-bug': {
    matte: true,
    posen: [
      ruecken(60, { fuesse: [[82, 64], [82, 64]], zehen: [180, 180], haende: beide([34, 58]) }),
      ruecken(60, { fuesse: [[103, 82], [82, 64]], zehen: [140, 180], haende: [[34, 58], [6, 82]] }),
    ],
  },
  'cla-bird-dog': {
    matte: true,
    posen: [vier(46), vier(46, { haende: [[86, BODEN + 1], [102, 56]], fuesse: [[24, 88], [6, 62]], zehen: [270, 290] })],
  },
  'cla-kabel-holzhacker': {
    kabel: { von: [104, -12] },
    inHand: 'griff',
    posen: [
      stehen(56, { fuesse: [[66, BODEN], [46, BODEN]], haende: beide([76, -2]) }),
      stehen(56, { rumpf: gerade(165), fuesse: [[66, BODEN], [46, BODEN]], knie: ['vorne', 'vorne'], haende: beide([70, 66]) }),
    ],
  },
  'cla-kettlebell-windmill': {
    matte: true,
    inHand: 'kettlebell',
    posen: [
      stehen(56, { haende: [[58, -10], [56, 46]] }),
      stehen(56, { huefte: [52, 47], rumpf: gerade(120), haende: [[78, 4], [66, 84]] }),
    ],
  },
  'cla-turkish-get-up': {
    matte: true,
    inHand: 'kettlebell',
    dauer: 4,
    posen: [
      ruecken(62, { fuesse: [[82, BODEN], [105, 88]], zehen: [90, 180], haende: [[34, 56], [44, 90]] }),
      {
        huefte: [62, 87],
        rumpf: gerade(215),
        kopf: 200,
        fuesse: [
          [82, BODEN],
          [105, 88],
        ],
        zehen: [90, 180],
        knie: ['oben', 'oben'],
        haende: [
          [48, 34],
          [34, 91],
        ],
      },
      knien(60, { fuesse: [[80, BODEN], [38, 88]], knie: ['vorne', 'unten'], zehen: [90, 270], haende: [[60, 9], [62, 66]] }),
      stehen(60, { haende: [[60, -10], [62, 46]] }),
      knien(60, { fuesse: [[80, BODEN], [38, 88]], knie: ['vorne', 'unten'], zehen: [90, 270], haende: [[60, 9], [62, 66]] }),
      {
        huefte: [62, 87],
        rumpf: gerade(215),
        kopf: 200,
        fuesse: [
          [82, BODEN],
          [105, 88],
        ],
        zehen: [90, 180],
        knie: ['oben', 'oben'],
        haende: [
          [48, 34],
          [34, 91],
        ],
      },
    ],
  },
}

/** Gleiche Bewegung von der Seite gesehen. */
export const CLASSIC_GLEICH: Record<string, string> = {
  'cla-diamond-liegestuetz': 'cla-liegestuetz',
  'cla-liegestuetz-breit': 'cla-liegestuetz',
  'cla-klimmzuege-im-untergriff': 'cla-klimmzuege',
  'cla-rudern-am-kabel-einarmig': 'cla-rudern-am-kabel',
  'cla-hammer-curls': 'cla-bizeps-curls-mit-kurzhanteln',
  'cla-hammer-curls-am-kabel-mit-seil': 'cla-bizeps-curls-am-kabel',
  'cla-beinpresse-einbeinig': 'cla-beinpresse',
  'cla-kettlebell-swing-einarmig': 'cla-kettlebell-swing',
}


