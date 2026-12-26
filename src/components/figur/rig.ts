// Figur-Rig: eine schlichte Seitenansicht-Figur, Blick nach rechts.
// Eine Pose legt Hüfte, Rumpfwinkel, Füsse und Hände fest; Knie und Ellbogen
// berechnet die Zwei-Gelenk-Kinematik. So bleiben Füsse am Boden und Hände am Gerät.

export type P = [number, number]
export type Beugung = 'vorne' | 'hinten' | 'oben' | 'unten'

export type Pose = {
  huefte: P
  rumpf: [number, number] // Winkel unterer/oberer Rumpf in Grad, 180 = senkrecht nach oben, 90 = nach vorne
  kopf?: number // Winkel Hals→Kopf, Standard = oberer Rumpf
  fuesse: [P, P] // Knöchel nah, fern
  zehen?: [number, number] // Fusswinkel, 90 = flach nach vorne
  haende: [P, P] // nah, fern
  knie?: [Beugung, Beugung] // nicht mehr verwendet: Knie beugt sich immer anatomisch
  ellbogen?: [Beugung, Beugung] // nicht mehr verwendet: Ellbogen beugt sich immer anatomisch
  hoch?: number // Schultern hochziehen (Shrugs), in Einheiten
  // Seitlich abgespreizt: von der Seite gesehen wirkt der Arm/das Bein kürzer (1 = ganz in der Bildebene)
  armKurz?: [number, number]
  beinKurz?: [number, number]
}

export type Teil = 'kurzhantel' | 'kettlebell' | 'kettlebellOben' | 'scheibe' | 'griff' | 'rolle' | 'platte' | 'polster'

export type Art = 'polster' | 'gestell'
/** Feste Form eines Geräts (Bank, Maschine, Wand). Rechtecke, Flächen und Kreise sind gefüllt, Linien gezogen. */
export type Form =
  | { rect: [number, number, number, number]; art?: Art }
  | { linie: [number, number, number, number]; art?: Art }
  | { poly: P[]; art?: Art }
  | { kreis: [number, number, number]; art?: Art }

export type Animation = {
  posen: Pose[] // 2 Posen: Start → Ende → Start; mehr Posen: der Reihe nach im Kreis
  dauer?: number // Sekunden pro ganzer Wiederholung
  halten?: boolean // statische Übung: nur leichte Bewegung zwischen den Posen
  matte?: boolean
  formen?: Form[] // fixe Geräte hinter der Figur
  vorne?: Form[] // fixe Geräte vor der Figur
  inHand?: Teil // Gerät an der nahen Hand
  beide?: boolean // gleiches Gerät auch an der fernen Hand
  amFuss?: { teil: Teil; versatz?: P } // Gerät am nahen Fuss (Beinpresse, Polster)
  kabel?: { von: P; an?: 'hand' | 'fuss' } // Kabelzug: Rolle bei `von`
  smith?: boolean // Führungsschiene der Smith Machine an der Hantelstange
}

export const L = { oberschenkel: 22, unterschenkel: 22, fuss: 7, rumpfU: 14, rumpfO: 14, hals: 9, kopf: 6, oberarm: 15, unterarm: 14 }

const rad = (g: number) => (g * Math.PI) / 180
const schritt = (p: P, winkel: number, laenge: number): P => [p[0] + Math.sin(rad(winkel)) * laenge, p[1] + Math.cos(rad(winkel)) * laenge]

/** Beide möglichen Lagen des mittleren Gelenks zwischen a und Ziel z. */
function gelenke(a: P, z: P, l1: number, l2: number): [P, P] {
  const dx = z[0] - a[0]
  const dy = z[1] - a[1]
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01)
  const basis = Math.atan2(dy, dx)
  const w = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))))
  return [
    [a[0] + Math.cos(basis + w) * l1, a[1] + Math.sin(basis + w) * l1],
    [a[0] + Math.cos(basis - w) * l1, a[1] + Math.sin(basis - w) * l1],
  ]
}

/** Knie: immer auf der Vorderseite des Beins (anatomisch), egal wie das Bein liegt.
 *  Vorderseite = Beinrichtung um 90 Grad gedreht (stehend: nach vorne). */
function knieGelenk(h: P, k: P, f = 1): P {
  const d: P = [k[0] - h[0], k[1] - h[1]]
  const l = Math.hypot(d[0], d[1]) || 1
  const vorne: P = [d[1] / l, -d[0] / l]
  const [a, b] = gelenke(h, k, L.oberschenkel * f, L.unterschenkel * f)
  const wert = (q: P) => (q[0] - h[0]) * vorne[0] + (q[1] - h[1]) * vorne[1]
  return wert(a) >= wert(b) ? a : b
}

/** Ellbogen: immer auf der Rückseite des Arms (Unterarm klappt Richtung Bizeps).
 *  Arm hängend: Ellbogen hinten. Arm über dem Kopf: Ellbogen vorne. */
function ellbogenGelenk(s: P, h: P, k = 1): P {
  const d: P = [h[0] - s[0], h[1] - s[1]]
  const l = Math.hypot(d[0], d[1]) || 1
  const hinten: P = [-d[1] / l, d[0] / l]
  const [a, b] = gelenke(s, h, L.oberarm * k, L.unterarm * k)
  const wert = (q: P) => (q[0] - s[0]) * hinten[0] + (q[1] - s[1]) * hinten[1]
  return wert(a) >= wert(b) ? a : b
}

/** Ziel auf erreichbare Distanz kürzen (Glied gestreckt). */
function erreichbar(a: P, z: P, l: number): P {
  const d = Math.hypot(z[0] - a[0], z[1] - a[1])
  if (d <= l) return z
  return [a[0] + ((z[0] - a[0]) / d) * l, a[1] + ((z[1] - a[1]) / d) * l]
}

export type Skelett = {
  rumpf: P[] // Hüfte, Mitte, Schulter
  kopf: P
  beine: [P[], P[]] // Hüfte, Knie, Knöchel, Zehe
  arme: [P[], P[]] // Schulter, Ellbogen, Hand
}

export function skelett(p: Pose): Skelett {
  const mitte = schritt(p.huefte, p.rumpf[0], L.rumpfU)
  const schulter = schritt(mitte, p.rumpf[1], L.rumpfO + (p.hoch ?? 0))
  const kopf = schritt(schulter, p.kopf ?? p.rumpf[1], L.hals)
  const bein = (i: 0 | 1): P[] => {
    const f = p.beinKurz?.[i] ?? 1
    const knoechel = erreichbar(p.huefte, p.fuesse[i], (L.oberschenkel + L.unterschenkel) * f - 0.01)
    const knie = knieGelenk(p.huefte, knoechel, f)
    return [p.huefte, knie, knoechel, schritt(knoechel, p.zehen?.[i] ?? 90, L.fuss)]
  }
  const arm = (i: 0 | 1): P[] => {
    const k = p.armKurz?.[i] ?? 1
    const hand = erreichbar(schulter, p.haende[i], (L.oberarm + L.unterarm) * k - 0.01)
    const ellbogen = ellbogenGelenk(schulter, hand, k)
    return [schulter, ellbogen, hand]
  }
  return { rumpf: [p.huefte, mitte, schulter], kopf, beine: [bein(0), bein(1)], arme: [arm(0), arm(1)] }
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixP = (a: P, b: P, t: number): P => [mix(a[0], b[0], t), mix(a[1], b[1], t)]

/** Zwischenpose. Gelenkrichtungen stammen aus der Startpose. */
export function zwischen(a: Pose, b: Pose, t: number): Pose {
  return {
    huefte: mixP(a.huefte, b.huefte, t),
    rumpf: [mix(a.rumpf[0], b.rumpf[0], t), mix(a.rumpf[1], b.rumpf[1], t)],
    kopf: a.kopf !== undefined || b.kopf !== undefined ? mix(a.kopf ?? a.rumpf[1], b.kopf ?? b.rumpf[1], t) : undefined,
    fuesse: [mixP(a.fuesse[0], b.fuesse[0], t), mixP(a.fuesse[1], b.fuesse[1], t)],
    zehen: [mix(a.zehen?.[0] ?? 90, b.zehen?.[0] ?? 90, t), mix(a.zehen?.[1] ?? 90, b.zehen?.[1] ?? 90, t)],
    haende: [mixP(a.haende[0], b.haende[0], t), mixP(a.haende[1], b.haende[1], t)],
    knie: a.knie,
    ellbogen: a.ellbogen,
    hoch: mix(a.hoch ?? 0, b.hoch ?? 0, t),
    armKurz: [mix(a.armKurz?.[0] ?? 1, b.armKurz?.[0] ?? 1, t), mix(a.armKurz?.[1] ?? 1, b.armKurz?.[1] ?? 1, t)],
    beinKurz: [mix(a.beinKurz?.[0] ?? 1, b.beinKurz?.[0] ?? 1, t), mix(a.beinKurz?.[1] ?? 1, b.beinKurz?.[1] ?? 1, t)],
  }
}

/** Bilder für eine Wiederholung mit sanftem Ein- und Ausschwingen.
 *  2 Posen: Start → Ende → Start. Mehr Posen: der Reihe nach und zurück zur ersten. */
export function bilder(posen: Pose[], n = 10): Skelett[] {
  const weich = (t: number) => (1 - Math.cos(Math.PI * t)) / 2
  const strecke = (a: Pose, b: Pose) => Array.from({ length: n }, (_, i) => skelett(zwischen(a, b, weich(i / n))))
  if (posen.length === 2) {
    const hin = [...strecke(posen[0], posen[1]), skelett(posen[1])]
    return [...hin, ...hin.slice(0, -1).reverse()]
  }
  const alle = posen.flatMap((a, i) => strecke(a, posen[(i + 1) % posen.length]))
  return [...alle, alle[0]]
}
