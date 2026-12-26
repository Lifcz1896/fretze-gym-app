import type { Animation, P, Pose } from './rig'
import { BODEN, ausfall, beide, beuge, bodensitz, gerade, hocke, kasten, knien, pfosten, plus, reck, ruecken, stehen, stuetz, stuetzUnten, unterarmstuetz, vier, wand } from './posen'
import { curl, druckenStehend, haengen, kniebeugeSmith, rudernSmith } from './classic'

// Figuren für die Erweiterung E5 (80 Übungen). Gleiche Konventionen wie classic.ts:
// Rückenlage Kopf links, Bauchlage und Vierfüssler Kopf rechts.

const halten = (a: Pose, b: Pose, extra: Partial<Animation> = {}): Animation => ({ matte: true, halten: true, dauer: 4, posen: [a, b], ...extra })
type Paar = [P, P]

// Kettlebell: Front-Rack (Kugel vor der Schulter) und über dem Kopf, nahe Hand. Ferne Hand hängt.
const rack = (x: number, y = 16): Paar => [[x + 6, y], [x + 1, 46]]
const ueberKopf = (x: number): Paar => [[x + 2, -10], [x + 1, 46]]
const KB = { matte: true, inHand: 'kettlebell' as const }
const LH = { matte: true, inHand: 'scheibe' as const }
const NACKEN = { armKurz: [0.45, 0.45] as [number, number] }

const hollow = (extra: Partial<Pose> = {}): Pose =>
  ruecken(60, { rumpf: [264, 250], kopf: 240, fuesse: [[101, 74], [101, 74]], zehen: [150, 150], haende: beide([6, 70]), ...extra })
const crunchFuesse = { fuesse: [[80, BODEN], [78, BODEN]] as Paar, zehen: [90, 90] as [number, number] }
const kniebeuge90 = { fuesse: [[82, 64], [82, 64]] as Paar, zehen: [180, 180] as [number, number] }

/** Halber Kniestand: nahes Bein vorne, fernes Knie am Boden. Schulter bei (x, 38). */
const halbknien = (x: number, extra: Partial<Pose> = {}): Pose => ({
  huefte: [x, 66],
  rumpf: gerade(180),
  fuesse: [[x + 20, BODEN], [x - 22, 88]],
  zehen: [90, 270],
  haende: [[x + 3, 66], [x + 1, 66]],
  ...extra,
})

/** Gerader Körper von den Füssen bis zur Schulter (schräge Stützpositionen). */
const linie = (fuss: P, s: P, extra: Partial<Pose> = {}): Pose => {
  const d: P = [s[0] - fuss[0], s[1] - fuss[1]]
  const l = Math.hypot(d[0], d[1])
  const w = (Math.atan2(d[0], d[1]) * 180) / Math.PI
  const h = plus(fuss, [(d[0] / l) * (l - 28), (d[1] / l) * (l - 28)])
  return { huefte: h, rumpf: gerade(w < 0 ? w + 360 : w), fuesse: [fuss, fuss], zehen: [20, 20], haende: beide([s[0], s[1] + 29]), ...extra }
}

/** Gehen: zwei Schrittstellungen im Wechsel. */
const gehen = (haende: Paar, extra: Partial<Pose> = {}): Pose[] => [
  stehen(56, { huefte: [56, 47.5], fuesse: [[66, BODEN], [46, BODEN]], haende, ...extra }),
  stehen(56, { huefte: [56, 47.5], fuesse: [[46, BODEN], [66, BODEN]], haende, ...extra }),
]

// Kettlebell-Schwungposition unten (zwischen den Beinen)
const schwungUnten = (haende: Paar): Pose => ({ huefte: [44, 52], rumpf: [122, 118], fuesse: [[56, BODEN], [53, BODEN]], haende })

export const ERWEITERUNG_ANIM: Record<string, Animation> = {
  // Körpergewicht: Core
  'cla-hollow-rock': {
    matte: true,
    dauer: 1.6,
    posen: [
      hollow({ rumpf: [262, 244], kopf: 236, fuesse: [[101, 82], [101, 82]], haende: beide([8, 62]) }),
      hollow({ rumpf: [268, 258], kopf: 248, fuesse: [[100, 64], [100, 64]], haende: beide([6, 78]) }),
    ],
  },
  'cla-hollow-flutter-kicks': {
    matte: true,
    dauer: 1,
    posen: [hollow({ fuesse: [[101, 68], [101, 80]] }), hollow({ fuesse: [[101, 80], [101, 68]] })],
  },
  'cla-seitstuetz-mit-durchgreifen': {
    matte: true,
    dauer: 2.6,
    posen: [
      unterarmstuetz({ huefte: [58, 74], rumpf: gerade(106), fuesse: [[16, 88], [18, 88]], zehen: [90, 90], haende: [[96, BODEN + 1], [80, 34]] }),
      unterarmstuetz({ huefte: [60, 70], rumpf: gerade(112), fuesse: [[16, 88], [18, 88]], zehen: [90, 90], haende: [[96, BODEN + 1], [76, 88]], armKurz: [1, 0.8] }),
    ],
  },
  'cla-fersen-tippen': {
    matte: true,
    dauer: 1.2,
    posen: [
      ruecken(60, { ...crunchFuesse, rumpf: [262, 244], kopf: 234, haende: [[64, 82], [52, 80]], armKurz: [1, 0.8] }),
      ruecken(60, { ...crunchFuesse, rumpf: [262, 244], kopf: 234, haende: [[52, 80], [64, 82]], armKurz: [0.8, 1] }),
    ],
  },
  'cla-butterfly-situps': {
    matte: true,
    dauer: 2.4,
    posen: [
      ruecken(60, { fuesse: [[80, 88], [80, 88]], beinKurz: [0.66, 0.66], zehen: [150, 150], haende: beide([4, 86]) }),
      ruecken(60, { rumpf: [162, 150], kopf: 135, fuesse: [[80, 88], [80, 88]], beinKurz: [0.66, 0.66], zehen: [150, 150], haende: beide([80, 86]) }),
    ],
  },
  'cla-reverse-crunch-am-boden': {
    matte: true,
    posen: [
      ruecken(60, { ...kniebeuge90, fuesse: [[84, 70], [84, 70]], haende: beide([44, 90]) }),
      ruecken(62, { huefte: [62, 80], rumpf: gerade(284), fuesse: [[62, 52], [62, 52]], zehen: [150, 150], haende: beide([44, 90]) }),
    ],
  },
  'cla-seitliche-crunches': {
    matte: true,
    dauer: 2,
    posen: [
      ruecken(60, { fuesse: [[96, 88], [96, 88]], zehen: [180, 180], haende: [[30, 78], [44, 88]] }),
      ruecken(60, { rumpf: [256, 236], kopf: 228, fuesse: [[96, 88], [96, 88]], zehen: [180, 180], haende: [[42, 62], [48, 86]] }),
    ],
  },
  'cla-scheibenwischer-am-boden': {
    matte: true,
    dauer: 2.6,
    posen: [
      ruecken(60, { ...kniebeuge90, haende: beide([38, 88]), armKurz: [0.3, 0.3] }),
      ruecken(60, { fuesse: [[78, 82], [78, 82]], beinKurz: [0.72, 0.72], zehen: [180, 180], haende: beide([38, 88]), armKurz: [0.3, 0.3] }),
    ],
  },
  'cla-beinheben-abwechselnd': {
    matte: true,
    dauer: 2.2,
    posen: [
      ruecken(60, { fuesse: [[64, 42], [103, 84]], zehen: [180, 160], haende: beide([40, 90]) }),
      ruecken(60, { fuesse: [[103, 84], [64, 42]], zehen: [160, 180], haende: beide([40, 90]) }),
    ],
  },
  'cla-v-ups-einbeinig': {
    matte: true,
    posen: [
      ruecken(60, { haende: beide([6, 86]) }),
      { huefte: [60, 86], rumpf: gerade(222), fuesse: [[90, 54], [103, 88]], zehen: [150, 180], haende: beide([86, 56]) },
    ],
  },
  'cla-plank-knie-zum-ellbogen': {
    matte: true,
    dauer: 1.8,
    posen: [unterarmstuetz({ fuesse: [[20, 85], [16, 85]] }), unterarmstuetz({ fuesse: [[58, 82], [16, 85]], beinKurz: [0.8, 1], zehen: [60, 10] })],
  },
  'cla-reverse-plank': halten(
    { huefte: [60, 72], rumpf: gerade(247), kopf: 252, fuesse: [[100, 88], [100, 88]], zehen: [150, 150], haende: beide([36, BODEN + 1]) },
    { huefte: [60, 73], rumpf: gerade(246), kopf: 251, fuesse: [[100, 88], [100, 88]], zehen: [150, 150], haende: beide([36, BODEN + 1]) },
  ),
  'cla-bird-dog-knie-zum-ellbogen': {
    matte: true,
    dauer: 2.4,
    posen: [
      vier(46, { haende: [[86, BODEN + 1], [102, 56]], fuesse: [[24, 88], [6, 62]], zehen: [270, 290] }),
      vier(46, { rumpf: gerade(96), haende: [[86, BODEN + 1], [62, 76]], fuesse: [[24, 88], [56, 74]], zehen: [270, 250] }),
    ],
  },
  'cla-beast-kick-through': {
    matte: true,
    dauer: 2.2,
    posen: [
      vier(48, { huefte: [48, 62], fuesse: [[30, 86], [28, 86]], zehen: [40, 40] }),
      { huefte: [52, 82], rumpf: gerade(212), kopf: 200, fuesse: [[96, 86], [34, BODEN]], zehen: [150, 90], haende: [[84, 52], [36, 89]] },
    ],
  },

  // Körpergewicht: Beine und Gesäss
  'cla-kosakenkniebeugen': {
    matte: true,
    dauer: 2.6,
    posen: [
      stehen(56, { beinKurz: [0.92, 0.92], haende: beide([60, 46]) }),
      { huefte: [50, 72], rumpf: [158, 162], fuesse: [[62, BODEN], [56, BODEN]], zehen: [180, 90], beinKurz: [0.5, 1], haende: beide([80, 50]) },
    ],
  },
  'cla-curtsy-lunge': {
    matte: true,
    dauer: 2.6,
    posen: [
      stehen(56, { haende: beide([64, 32]) }),
      { huefte: [52, 66], rumpf: gerade(176), fuesse: [[62, BODEN], [38, 87]], zehen: [90, 50], beinKurz: [1, 0.9], haende: beide([60, 44]) },
    ],
  },
  'cla-ausfallschritte-gehend': {
    matte: true,
    dauer: 2.4,
    posen: [stehen(48, { haende: beide([50, 46]) }), ausfall(62, { haende: beide([54, 66]) })],
  },
  'cla-split-squat': {
    matte: true,
    dauer: 2.4,
    posen: [ausfall(56, { huefte: [48, 50], haende: beide([51, 50]) }), ausfall(56, { haende: beide([51, 66]) })],
  },
  'cla-hockspruenge': {
    matte: true,
    dauer: 1.3,
    posen: [
      stehen(56, { huefte: [50, 58], rumpf: gerade(165), haende: beide([52, 58]) }),
      { huefte: [56, 30], rumpf: gerade(180), fuesse: [[74, 56], [72, 56]], zehen: [60, 60], haende: beide([70, 38]) },
    ],
  },
  'cla-weitsprung': {
    matte: true,
    dauer: 1.8,
    posen: [
      { huefte: [34, 64], rumpf: gerade(140), fuesse: [[50, BODEN], [47, BODEN]], haende: beide([24, 56]) },
      { huefte: [66, 40], rumpf: gerade(150), fuesse: [[52, 70], [50, 70]], zehen: [40, 40], haende: beide([98, 22]) },
    ],
  },
  'cla-skater-squat': {
    matte: true,
    dauer: 2.6,
    posen: [
      stehen(56, { fuesse: [[58, BODEN], [36, 72]], zehen: [90, 230], haende: beide([60, 46]) }),
      { huefte: [46, 70], rumpf: gerade(138), fuesse: [[60, BODEN], [28, 86]], zehen: [90, 260], haende: beide([94, 54]) },
    ],
  },
  'cla-sissy-squat-mit-halt': {
    formen: [pfosten(92)],
    posen: [
      stehen(56, { haende: [[90, 42], [58, 46]] }),
      { huefte: [56, 66], rumpf: gerade(204), kopf: 196, fuesse: [[58, 86], [56, 86]], zehen: [40, 40], haende: [[90, 48], [46, 52]] },
    ],
  },
  'cla-wadenheben-einbeinig': {
    formen: [wand(92)],
    dauer: 1.8,
    posen: [
      stehen(56, { fuesse: [[58, BODEN], [44, 76]], zehen: [90, 200], haende: [[90, 30], [58, 46]] }),
      stehen(56, { huefte: [56, 42], fuesse: [[58, 86], [44, 72]], zehen: [40, 200], haende: [[90, 26], [58, 42]] }),
    ],
  },
  'cla-tibialis-heben-an-der-wand': {
    formen: [wand(20)],
    dauer: 1.6,
    posen: [
      { huefte: [44, 50], rumpf: gerade(217), kopf: 205, fuesse: [[62, BODEN], [60, BODEN]], haende: beide([42, 56]) },
      { huefte: [44, 50], rumpf: gerade(217), kopf: 205, fuesse: [[62, BODEN], [60, BODEN]], zehen: [140, 140], haende: beide([42, 56]) },
    ],
  },
  'cla-fire-hydrant': {
    matte: true,
    posen: [vier(46), vier(46, { fuesse: [[34, 64], [24, 88]], beinKurz: [0.58, 1] })],
  },
  'cla-frog-pumps': {
    matte: true,
    dauer: 1.4,
    posen: [
      ruecken(60, { fuesse: [[76, 88], [76, 88]], beinKurz: [0.6, 0.6], zehen: [90, 90], haende: beide([44, 90]) }),
      ruecken(60, { huefte: [58, 74], rumpf: gerade(296), fuesse: [[76, 88], [76, 88]], beinKurz: [0.6, 0.6], zehen: [90, 90], haende: beide([44, 90]) }),
    ],
  },
  'cla-glute-bridge-einbeinig-fuss-erhoeht': {
    formen: [kasten(84, 108, 74)],
    posen: [
      ruecken(60, { fuesse: [[90, 70], [76, 46]], zehen: [90, 170], haende: beide([44, 90]) }),
      ruecken(60, { huefte: [60, 66], rumpf: gerade(306), fuesse: [[90, 70], [86, 30]], zehen: [90, 170], haende: beide([44, 90]) }),
    ],
  },
  'cla-seitliches-beinheben-liegend': {
    matte: true,
    posen: [
      ruecken(60, { fuesse: [[103, 86], [103, 88]], zehen: [90, 90], haende: [[52, 86], [26, 80]] }),
      ruecken(60, { fuesse: [[98, 64], [103, 88]], zehen: [70, 90], haende: [[52, 86], [26, 80]] }),
    ],
  },
  'cla-clamshell': {
    matte: true,
    posen: [
      ruecken(60, { fuesse: [[84, 88], [84, 88]], zehen: [180, 180], haende: [[66, 86], [26, 80]] }),
      ruecken(60, { fuesse: [[82, 84], [84, 88]], beinKurz: [0.62, 1], zehen: [180, 180], haende: [[66, 80], [26, 80]] }),
    ],
  },
  'cla-hamstring-walkout': {
    matte: true,
    dauer: 2.8,
    posen: [
      ruecken(60, { huefte: [58, 72], rumpf: gerade(300), fuesse: [[80, BODEN], [78, BODEN]], zehen: [90, 90], haende: beide([44, 90]) }),
      ruecken(60, { huefte: [60, 78], rumpf: gerade(290), fuesse: [[100, 88], [98, 88]], zehen: [150, 150], haende: beide([44, 90]) }),
    ],
  },
  'cla-reverse-nordic': {
    matte: true,
    dauer: 3,
    posen: [
      knien(56, { fuesse: [[34, 88], [34, 88]], zehen: [200, 200], haende: beide([60, 64]) }),
      knien(56, { huefte: [43.4, 70], rumpf: gerade(215), kopf: 210, fuesse: [[34, 88], [34, 88]], zehen: [200, 200], haende: beide([46, 70]) }),
    ],
  },
  'cla-donkey-kicks': {
    matte: true,
    posen: [vier(46), vier(46, { fuesse: [[26, 44], [24, 88]], zehen: [180, 270] })],
  },
  'cla-isometrischer-split-squat': halten(ausfall(56, { haende: beide([51, 66]) }), ausfall(56, { huefte: [48, 65], haende: beide([51, 65]) })),

  // Körpergewicht: Oberkörper
  'cla-archer-liegestuetz': {
    matte: true,
    posen: [stuetz({ armKurz: [0.92, 0.92] }), stuetzUnten({ armKurz: [1, 0.5] })],
  },
  'cla-dive-bomber-liegestuetz': {
    matte: true,
    dauer: 3,
    posen: [
      { huefte: [48, 50], rumpf: gerade(45), fuesse: [[24, 88], [24, 88]], zehen: [40, 40], haende: beide([82, BODEN + 1]) },
      { huefte: [54, 72], rumpf: gerade(84), kopf: 96, fuesse: [[24, 88], [24, 88]], zehen: [30, 30], haende: beide([82, BODEN + 1]) },
      { huefte: [60, 84], rumpf: gerade(140), kopf: 150, fuesse: [[24, 88], [24, 88]], zehen: [0, 0], haende: beide([82, BODEN + 1]) },
    ],
  },
  'cla-negative-liegestuetz': { matte: true, dauer: 4, posen: [stuetz(), stuetzUnten({ huefte: [64, 83], rumpf: gerade(93) })] },
  'cla-klatsch-liegestuetz': {
    matte: true,
    dauer: 1.4,
    posen: [stuetzUnten(), stuetz({ huefte: [61, 64], rumpf: gerade(114), haende: beide([84, 80]) })],
  },
  'cla-handstand-an-der-wand': halten(
    { huefte: [84, 34], rumpf: gerade(0), kopf: 0, fuesse: [[85, -10], [84, -10]], zehen: [180, 180], haende: beide([84, BODEN + 1]) },
    { huefte: [84, 35], rumpf: gerade(1), kopf: 0, fuesse: [[85, -9], [84, -9]], zehen: [180, 180], haende: beide([84, BODEN + 1]) },
    { matte: true, formen: [wand(92)] },
  ),
  'cla-pseudo-planche-lean': halten(
    stuetz({ huefte: [62, 74], rumpf: gerade(104), haende: beide([80, BODEN + 1]) }),
    stuetz({ huefte: [63, 74], rumpf: gerade(103), haende: beide([80, BODEN + 1]) }),
  ),
  'cla-trizepsstrecken-mit-koerpergewicht': {
    formen: [kasten(80, 110, 66)],
    posen: [linie([22, 88], [84, 40], { haende: beide([88, 66]) }), linie([22, 88], [74, 54], { haende: beide([88, 66]) })],
  },

  // Klimmzugstange
  'cla-negative-klimmzuege': {
    formen: reck(),
    dauer: 4,
    posen: [haengen({ huefte: [58, 47], rumpf: [180, 182], fuesse: [[52, 74], [50, 74]] }), haengen()],
  },
  'cla-schulterblatt-klimmzuege': {
    formen: reck(),
    dauer: 2,
    posen: [haengen({ hoch: 2, huefte: [59, 68], fuesse: [[52, 94], [50, 94]] }), haengen({ hoch: -1, huefte: [59, 63], fuesse: [[52, 89], [50, 89]] })],
  },
  'cla-l-sitz-haengend-gehockt': {
    formen: reck(),
    halten: true,
    dauer: 4,
    posen: [haengen({ fuesse: [[80, 84], [78, 84]], zehen: [90, 90] }), haengen({ fuesse: [[80, 83], [78, 83]], zehen: [90, 90], huefte: [59, 65] })],
  },
  'cla-haengendes-knieheben-schraeg': {
    formen: reck(),
    posen: [haengen(), haengen({ rumpf: gerade(186), fuesse: [[62, 70], [60, 72]], beinKurz: [0.84, 0.84], zehen: [60, 60] })],
  },

  // Kettlebell
  'cla-kettlebell-clean-einarmig': {
    ...KB,
    dauer: 2.2,
    posen: [schwungUnten([[50, 70], [56, 62]]), stehen(56, { haende: [[66, 34], [57, 46]] }), stehen(56, { haende: rack(56) })],
  },
  'cla-kettlebell-squat-clean-einarmig': {
    ...KB,
    dauer: 2.8,
    posen: [schwungUnten([[50, 70], [56, 62]]), hocke(58, { rumpf: [158, 168], haende: [[62, 44], [66, 60]] }), stehen(56, { haende: rack(56) })],
  },
  'cla-kettlebell-goblet-kosakenkniebeuge': {
    ...KB,
    dauer: 2.6,
    posen: [
      stehen(56, { beinKurz: [0.92, 0.92], haende: beide([64, 28]) }),
      { huefte: [50, 72], rumpf: [160, 166], fuesse: [[62, BODEN], [56, BODEN]], zehen: [180, 90], beinKurz: [0.5, 1], haende: beide([62, 54]) },
    ],
  },
  'cla-kettlebell-sumo-kreuzheben': {
    ...KB,
    posen: [
      hocke(58, { huefte: [46, 70], rumpf: gerade(148), beinKurz: [0.9, 0.9], haende: beide([60, 76]) }),
      stehen(56, { beinKurz: [0.9, 0.9], huefte: [56, 49], haende: beide([58, 48]) }),
    ],
  },
  'cla-kettlebell-koffer-kreuzheben-einarmig': {
    ...KB,
    posen: [hocke(58, { huefte: [44, 68], rumpf: gerade(140), haende: [[58, 78], [62, 70]] }), stehen(56, { haende: [[57, 47], [58, 46]] })],
  },
  'cla-kettlebell-thruster-einarmig': {
    ...KB,
    dauer: 2.2,
    posen: [hocke(58, { rumpf: [158, 168], haende: [[62, 42], [66, 58]] }), stehen(56, { haende: ueberKopf(56) })],
  },
  'cla-kettlebell-push-press-einarmig': {
    ...KB,
    dauer: 2,
    posen: [stehen(56, { haende: rack(56) }), stehen(56, { huefte: [53, 53], haende: rack(55, 23) }), stehen(56, { haende: ueberKopf(56) })],
  },
  'cla-kettlebell-z-press-einarmig': {
    ...KB,
    posen: [bodensitz(52, { haende: [[58, 57], [46, 84]] }), bodensitz(52, { haende: [[54, 31], [46, 84]] })],
  },
  'cla-kettlebell-schulterdruecken-halbkniend': {
    ...KB,
    posen: [halbknien(52, { haende: [[58, 36], [55, 66]] }), halbknien(52, { haende: [[54, 10], [55, 66]] })],
  },
  'cla-kettlebell-bottoms-up-press': {
    matte: true,
    inHand: 'kettlebellOben',
    dauer: 3,
    posen: [stehen(56, { haende: [[62, 20], [57, 46]] }), stehen(56, { haende: [[58, -4], [57, 46]] })],
  },
  'cla-kettlebell-bodendruecken-einarmig': {
    ...KB,
    posen: [
      ruecken(60, { ...crunchFuesse, haende: [[38, 74], [44, 90]] }),
      ruecken(60, { ...crunchFuesse, haende: [[33, 58], [44, 90]] }),
    ],
  },
  'cla-kettlebell-front-rack-kniebeuge-einarmig': {
    ...KB,
    posen: [stehen(56, { haende: rack(56) }), hocke(58, { rumpf: [158, 168], haende: [[62, 42], [66, 60]] })],
  },
  'cla-kettlebell-ueberkopf-kniebeuge-einarmig': {
    ...KB,
    dauer: 2.8,
    posen: [stehen(56, { haende: ueberKopf(56) }), hocke(58, { rumpf: [160, 170], haende: [[59, 16], [68, 60]] })],
  },
  'cla-kettlebell-split-squat-front-rack': {
    ...KB,
    dauer: 2.4,
    posen: [ausfall(56, { huefte: [48, 50], haende: [[54, 22], [49, 50]] }), ausfall(56, { haende: [[54, 36], [49, 66]] })],
  },
  'cla-kettlebell-rueckwaerts-ausfallschritt-front-rack': {
    ...KB,
    dauer: 2.6,
    posen: [stehen(56, { haende: rack(56) }), ausfall(56, { haende: [[54, 36], [49, 66]] })],
  },
  'cla-kettlebell-koffertragen': { ...KB, dauer: 1.2, posen: gehen([[57, 47], [57, 47]]) },
  'cla-kettlebell-front-rack-tragen': { ...KB, dauer: 1.2, posen: gehen([[62, 17], [57, 47]]) },
  'cla-kettlebell-ueberkopf-tragen': { ...KB, dauer: 1.2, posen: gehen([[58, -9], [57, 47]]) },
  'cla-kettlebell-koffer-marsch': {
    ...KB,
    dauer: 1.4,
    posen: [
      stehen(56, { fuesse: [[72, 68], [55, BODEN]], zehen: [90, 90], haende: [[57, 46], [62, 40]] }),
      stehen(56, { fuesse: [[58, BODEN], [70, 68]], zehen: [90, 90], haende: [[57, 46], [50, 40]] }),
    ],
  },
  'cla-kettlebell-around-the-world': {
    ...KB,
    dauer: 2.4,
    posen: [
      stehen(56, { haende: beide([70, 50]), armKurz: [0.9, 0.9] }),
      stehen(56, { haende: beide([58, 54]), armKurz: [0.7, 0.7] }),
      stehen(56, { haende: beide([42, 50]), armKurz: [0.9, 0.9] }),
      stehen(56, { haende: beide([56, 54]), armKurz: [0.7, 0.7] }),
    ],
  },
  'cla-kettlebell-turkish-sit-up': {
    ...KB,
    dauer: 3,
    posen: [
      ruecken(62, { fuesse: [[82, BODEN], [105, 88]], zehen: [90, 180], haende: [[34, 56], [44, 90]] }),
      { huefte: [62, 87], rumpf: gerade(215), kopf: 200, fuesse: [[82, BODEN], [105, 88]], zehen: [90, 180], haende: [[48, 34], [34, 91]] },
    ],
  },
  'cla-kettlebell-arm-bar': {
    ...KB,
    halten: true,
    dauer: 4,
    posen: [
      ruecken(62, { fuesse: [[105, 88], [105, 88]], zehen: [180, 180], haende: [[34, 56], [44, 90]] }),
      ruecken(62, { fuesse: [[86, 88], [105, 88]], beinKurz: [0.8, 1], zehen: [200, 180], haende: [[35, 57], [24, 90]] }),
    ],
  },
  'cla-kettlebell-bizeps-curl': { ...KB, posen: curl() },
  'cla-kettlebell-holzhacker-halbkniend': {
    ...KB,
    dauer: 2.4,
    posen: [halbknien(52, { rumpf: gerade(172), haende: beide([44, 64]) }), halbknien(52, { rumpf: gerade(184), haende: beide([70, 12]), armKurz: [0.9, 0.9] })],
  },
  'cla-kettlebell-plank-pull-through': {
    ...KB,
    dauer: 2.2,
    posen: [
      stuetz({ fuesse: [[22, 85], [16, 85]], haende: [[98, 80], [89, BODEN + 1]] }),
      stuetz({ fuesse: [[22, 85], [16, 85]], haende: [[72, 80], [89, BODEN + 1]] }),
    ],
  },
  'cla-kettlebell-dead-bug': {
    ...KB,
    posen: [
      ruecken(60, { fuesse: [[82, 64], [82, 64]], zehen: [180, 180], haende: beide([34, 58]) }),
      ruecken(60, { fuesse: [[103, 82], [82, 64]], zehen: [140, 180], haende: beide([34, 58]) }),
    ],
  },
  'cla-kettlebell-hollow-hold': {
    ...KB,
    halten: true,
    dauer: 4,
    posen: [hollow({ haende: beide([12, 64]) }), hollow({ rumpf: [264, 252], kopf: 242, fuesse: [[101, 76], [101, 76]], haende: beide([12, 66]) })],
  },

  // Langhantel
  'cla-kreuzheben-mit-langhantel': {
    ...LH,
    posen: [hocke(58, { huefte: [42, 64], rumpf: gerade(128), haende: beide([64, 84]) }), stehen(56, { haende: beide([59, 47]) })],
  },
  'cla-kniebeugen-mit-langhantel': { ...LH, posen: kniebeugeSmith },
  'cla-frontkniebeugen-mit-langhantel': {
    ...LH,
    posen: [stehen(56, { haende: beide([64, 18]) }), hocke(58, { huefte: [46, 74], rumpf: [162, 172], haende: beide([64, 46]) })],
  },
  'cla-rumaenisches-kreuzheben-mit-langhantel': { ...LH, posen: [stehen(56, { haende: beide([59, 47]) }), beuge(56, { haende: beide([70, 70]) })] },
  'cla-rudern-vorgebeugt-mit-langhantel': { ...rudernSmith('scheibe'), smith: false, matte: true },
  'cla-schulterdruecken-stehend-mit-langhantel': { ...LH, posen: druckenStehend(56) },
  'cla-bizeps-curls-mit-langhantel': { ...LH, posen: curl() },
  'cla-good-morning-mit-langhantel': {
    ...LH,
    posen: [stehen(56, { haende: beide([53, 15]), ...NACKEN }), beuge(56, { haende: beide([68, 33]), knie: ['vorne', 'vorne'], ...NACKEN })],
  },
  'cla-glute-bridge-mit-langhantel': {
    ...LH,
    posen: [
      ruecken(60, { ...crunchFuesse, haende: beide([60, 80]) }),
      ruecken(60, { huefte: [58, 70], rumpf: gerade(300), ...crunchFuesse, haende: beide([58, 63]) }),
    ],
  },
}
