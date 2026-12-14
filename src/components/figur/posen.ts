import { L, type Form, type P, type Pose } from './rig'

// Bausteine für Posen. Bildfläche 120 × 100 (oben bis -14 für Arme über dem Kopf),
// Boden (Mattenoberkante) bei y = 92.5, Figur blickt nach rechts.
// Rückenlage: Kopf links. Bauchlage und Vierfüssler: Kopf rechts.

export const BODEN = 90 // Knöchelhöhe, wenn der Fuss flach steht
export const LIEGEN = 86 // Körpermitte beim Liegen auf dem Boden
export const RUMPF = L.rumpfU + L.rumpfO

const rad = (g: number) => (g * Math.PI) / 180
const richtung = (w: number): P => [Math.sin(rad(w)), Math.cos(rad(w))]
export const plus = (p: P, d: P): P => [p[0] + d[0], p[1] + d[1]]

/** Schulterpunkt bei geradem Rumpf. */
export function schulter(huefte: P, w: number): P {
  const r = richtung(w)
  return [huefte[0] + r[0] * RUMPF, huefte[1] + r[1] * RUMPF]
}

/** Hüfte so wählen, dass die Schulter an einem bestimmten Punkt liegt (gerader Rumpf). */
export function huefteFuer(s: P, w: number): P {
  const r = richtung(w)
  return [s[0] - r[0] * RUMPF, s[1] - r[1] * RUMPF]
}

export const beide = (p: P, dx = -2): [P, P] => [p, [p[0] + dx, p[1]]]
export const gerade = (w: number): [number, number] => [w, w]

/** Aufrecht stehend, Arme hängend. Schulter bei (x, 18.1). */
export function stehen(x: number, extra: Partial<Pose> = {}): Pose {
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

/** Tiefe Kniebeuge. Schulter etwa bei (x - 1, 46). */
export function hocke(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x - 12, 72],
    rumpf: [152, 162],
    fuesse: [
      [x + 2, BODEN],
      [x - 1, BODEN],
    ],
    haende: beide([x + 22, 44]),
    ellbogen: ['unten', 'unten'],
    ...extra,
  }
}

/** Ausfallschritt unten (vorderes Bein nah). Schulter bei (x - 8, 38). */
export function ausfall(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x - 8, 66],
    rumpf: [180, 180],
    fuesse: [
      [x + 6, BODEN],
      [x - 26, 86],
    ],
    zehen: [90, 50],
    knie: ['vorne', 'unten'],
    haende: [
      [x - 5, 66],
      [x - 7, 66],
    ],
    ...extra,
  }
}

/** Hüftbeuge mit fast gestreckten Beinen. Schulter bei etwa (x + 15, 36). */
export function beuge(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x - 10, 49],
    rumpf: [118, 114],
    fuesse: [
      [x + 2, BODEN],
      [x - 1, BODEN],
    ],
    haende: beide([x + 16, 64]),
    ...extra,
  }
}

/** Liegestütz oben. Schulter bei (88.6, 62.9). */
export function stuetz(extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [61.9, 71.5],
    rumpf: gerade(107.8),
    fuesse: [
      [20, 85],
      [20, 85],
    ],
    zehen: [10, 10],
    knie: ['oben', 'oben'],
    haende: beide([89, BODEN + 1]),
    ellbogen: ['oben', 'oben'],
    ...extra,
  }
}

/** Liegestütz unten. */
export function stuetzUnten(extra: Partial<Pose> = {}): Pose {
  return stuetz({ huefte: [63.8, 80.7], rumpf: gerade(95.6), ...extra })
}

/** Unterarmstütz (Plank). Schulter bei etwa (87.9, 77.6). */
export function unterarmstuetz(extra: Partial<Pose> = {}): Pose {
  return stuetz({ huefte: [60, 80], rumpf: gerade(95), haende: beide([102, BODEN + 1]), ellbogen: ['unten', 'unten'], ...extra })
}

/** Rückenlage auf dem Boden, Kopf links. Schulter bei (x - 28, 86). */
export function ruecken(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x, LIEGEN],
    rumpf: gerade(270),
    kopf: 270,
    fuesse: [
      [x + 43, 88],
      [x + 43, 88],
    ],
    zehen: [180, 180],
    knie: ['oben', 'oben'],
    haende: [
      [x - 2, 89],
      [x - 4, 89],
    ],
    ellbogen: ['oben', 'oben'],
    ...extra,
  }
}

/** Bauchlage, Kopf rechts. Schulter bei (x + 28, 86). */
export function bauch(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x, LIEGEN],
    rumpf: gerade(90),
    fuesse: [
      [x - 43, 88],
      [x - 43, 88],
    ],
    zehen: [270, 270],
    knie: ['unten', 'unten'],
    haende: [
      [x + 2, 89],
      [x, 89],
    ],
    ...extra,
  }
}

/** Vierfüssler, Kopf rechts. Schulter bei (x + 27.6, 61.1). */
export function vier(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x, 66],
    rumpf: gerade(100),
    fuesse: [
      [x - 22, 88],
      [x - 22, 88],
    ],
    zehen: [270, 270],
    knie: ['unten', 'unten'],
    haende: beide([x + 29, BODEN + 1]),
    ...extra,
  }
}

/** Aufrecht kniend. Schulter bei (x, 38). */
export function knien(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x, 66],
    rumpf: gerade(180),
    fuesse: [
      [x - 22, 88],
      [x - 22, 88],
    ],
    zehen: [270, 270],
    knie: ['unten', 'unten'],
    haende: [
      [x + 3, 66],
      [x + 1, 66],
    ],
    ...extra,
  }
}

/** Sitzend auf einer Fläche mit Oberkante `oben`, Füsse am Boden. */
export function sitzen(x: number, oben: number, extra: Partial<Pose> = {}): Pose {
  const y = oben - 5.5
  return {
    huefte: [x, y],
    rumpf: gerade(180),
    fuesse: [
      [x + 22, BODEN],
      [x + 20, BODEN],
    ],
    knie: ['oben', 'oben'],
    haende: [
      [x + 6, y],
      [x + 4, y],
    ],
    ...extra,
  }
}

/** Sitzend auf dem Boden, Beine gestreckt. Schulter bei (x, 59). */
export function bodensitz(x: number, extra: Partial<Pose> = {}): Pose {
  return {
    huefte: [x, 87],
    rumpf: gerade(180),
    fuesse: [
      [x + 43, 88],
      [x + 43, 88],
    ],
    zehen: [180, 180],
    knie: ['oben', 'oben'],
    haende: [
      [x - 6, 91],
      [x - 8, 91],
    ],
    ...extra,
  }
}

// Geräte

/** Flachbank von x1 bis x2 mit Polster-Oberkante `oben`. */
export function bank(x1: number, x2: number, oben: number): Form[] {
  return [
    { linie: [x1 + 5, oben + 4, x1 + 5, 92.5] },
    { linie: [x2 - 5, oben + 4, x2 - 5, 92.5] },
    { rect: [x1, oben, x2 - x1, 5] },
  ]
}

/** Gepolsterter Balken von a nach b. */
export function balken(a: P, b: P, dicke = 5): Form {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const n: P = [(-(b[1] - a[1]) / d) * (dicke / 2), ((b[0] - a[0]) / d) * (dicke / 2)]
  return { poly: [plus(a, n), plus(b, n), plus(b, [-n[0], -n[1]]), plus(a, [-n[0], -n[1]])] }
}

/** Rückenlehne hinter einem geraden Rumpf (Winkel w) ab der Hüfte. */
export function lehne(huefte: P, w: number, laenge = 32): Form {
  const r = richtung(w)
  // nach hinten versetzt (Rückenseite)
  const hinten: P = [r[1] * 9, -r[0] * 9]
  const a = plus(huefte, [hinten[0] - r[0] * 4, hinten[1] - r[1] * 4])
  const b = plus(a, [r[0] * laenge, r[1] * laenge])
  return balken(a, b, 5)
}

/** Sitz mit Lehne: Sitzfläche unter der Hüfte, Lehne entlang des Rumpfs. */
export function stuhl(huefte: P, w: number, breite = 24): Form[] {
  const oben = huefte[1] + 5.5
  return [
    { linie: [huefte[0], oben + 4, huefte[0], 92.5] },
    { rect: [huefte[0] - 8, oben, breite, 5] },
    lehne(huefte, w),
  ]
}

export const pfosten = (x: number, y1 = -14, y2 = 92.5): Form => ({ linie: [x, y1, x, y2] })
export const stange = (x1: number, x2: number, y: number): Form => ({ linie: [x1, y, x2, y] })
export const wand = (x: number): Form => ({ rect: [x, -14, 5, 106.5], art: 'gestell' })
export const rolle = (x: number, y = 86, r = 6.5): Form => ({ kreis: [x, y, r] })
export const kasten = (x1: number, x2: number, oben: number): Form => ({ rect: [x1, oben, x2 - x1, 92.5 - oben] })

/** Dip-Station: Holm auf Höhe y. */
export const dipStation = (y: number): Form[] => [pfosten(46, y, 92.5), pfosten(78, y, 92.5), stange(38, 86, y)]

/** Klimmzugstange auf Höhe y mit Pfosten. */
export const reck = (y = 10): Form[] => [pfosten(100, y, 92.5), stange(30, 102, y)]
