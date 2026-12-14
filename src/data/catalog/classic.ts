import type { Uebung } from './types'

// Katalog Workout Classic, abgestimmt auf die Geräte im Gym.
type Roh = {
  name: string
  geraet: string
  koerpergewicht?: boolean
  schritte: string[]
  tipps: string[]
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const G = (gruppe: string, liste: Roh[]): Uebung[] =>
  liste.map((r) => ({ ...r, id: 'cla-' + slugify(r.name), art: 'classic', gruppe, platzhalter: false }))

export const CLASSIC: Uebung[] = [
  ...G('Brust', [
    {
      name: 'Bankdrücken an der Smith Machine',
      geraet: 'Smith Machine mit Bank',
      schritte: [
        'Bank flach unter die Stange stellen, so dass die Stange über der unteren Brust liegt.',
        'Hinlegen, Füsse fest am Boden, Stange etwas breiter als schulterbreit greifen.',
        'Stange aus den Haken drehen und kontrolliert zur Brust senken.',
        'Kraftvoll nach oben drücken, bis die Arme fast gestreckt sind.',
      ],
      tipps: ['Schulterblätter zusammen und nach unten ziehen.', 'Ellbogen etwa 45 Grad vom Körper, nicht ganz seitlich.'],
    },
    {
      name: 'Schrägbankdrücken mit Kurzhanteln',
      geraet: 'Schrägbank, Kurzhanteln',
      schritte: [
        'Schrägbank auf etwa 30 Grad stellen und mit den Hanteln auf den Oberschenkeln hinsetzen.',
        'Zurücklehnen und die Hanteln neben die Brust bringen.',
        'Hanteln nach oben drücken, bis die Arme fast gestreckt sind.',
        'Langsam wieder neben die Brust senken.',
      ],
      tipps: ['Nicht zu steil stellen, sonst arbeiten vor allem die Schultern.', 'Hanteln oben nicht zusammenschlagen.'],
    },
    {
      name: 'Kurzhantel-Fliegende',
      geraet: 'Schrägbank flach, Kurzhanteln',
      schritte: [
        'Flach auf die Bank legen, Hanteln über der Brust, Handflächen zueinander.',
        'Arme leicht gebeugt in einem weiten Bogen seitlich senken.',
        'Wenn die Brust gedehnt ist, im gleichen Bogen zurück nach oben führen.',
      ],
      tipps: ['Ellbogenwinkel während der ganzen Bewegung gleich lassen.', 'Lieber leicht und sauber als schwer.'],
    },
    {
      name: 'Kabel-Crossover',
      geraet: 'Kabelzug',
      schritte: [
        'Beide Rollen oben einhängen, Griffe fassen und einen Schritt nach vorne gehen.',
        'Oberkörper leicht nach vorne neigen, Arme leicht gebeugt seitlich.',
        'Griffe in einem Bogen vor dem Bauch zusammenführen.',
        'Langsam zurück, bis die Brust gedehnt ist.',
      ],
      tipps: ['Bewegung kommt aus der Schulter, nicht aus den Ellbogen.', 'Stabil stehen, Schrittstellung hilft.'],
    },
    {
      name: 'Dips für die Brust',
      geraet: 'Dip Station',
      koerpergewicht: true,
      schritte: [
        'In die Dip Station stützen, Arme gestreckt.',
        'Oberkörper leicht nach vorne neigen.',
        'Langsam absenken, bis die Oberarme etwa parallel zum Boden sind.',
        'Wieder nach oben drücken.',
      ],
      tipps: ['Schultern weg von den Ohren halten.', 'Nur so tief, wie es in den Schultern angenehm ist.'],
    },
    {
      name: 'Liegestütz',
      geraet: 'Matte',
      koerpergewicht: true,
      schritte: [
        'Hände etwas breiter als schulterbreit aufsetzen, Körper gerade von Kopf bis Fuss.',
        'Brust kontrolliert Richtung Boden senken.',
        'Wieder hochdrücken, bis die Arme gestreckt sind.',
      ],
      tipps: ['Bauch und Gesäss anspannen, kein Hohlkreuz.', 'Zu schwer? Knie aufsetzen.'],
    },
  ]),
  ...G('Rücken', [
    {
      name: 'Klimmzüge',
      geraet: 'Klimmzugstange',
      koerpergewicht: true,
      schritte: [
        'Stange etwas breiter als schulterbreit greifen, Handflächen nach vorne.',
        'Mit gestreckten Armen hängen, Schultern aktiv nach unten ziehen.',
        'Hochziehen, bis das Kinn über der Stange ist.',
        'Kontrolliert wieder ganz ablassen.',
      ],
      tipps: ['Nicht schwingen.', 'Zusatzgewicht nur, wenn 8 saubere Wiederholungen klappen.'],
    },
    {
      name: 'Latzug am Kabel',
      geraet: 'Kabelzug von oben',
      schritte: [
        'Breite Stange oben einhängen und knien oder sitzen, so dass die Arme gestreckt sind.',
        'Brust heraus, leicht nach hinten lehnen.',
        'Stange zur oberen Brust ziehen, Ellbogen nach unten.',
        'Langsam zurück, bis die Arme gestreckt sind.',
      ],
      tipps: ['Zieh mit dem Rücken, nicht mit den Armen.', 'Nicht hinter den Nacken ziehen.'],
    },
    {
      name: 'Rudern am Kabel',
      geraet: 'Kabelzug von unten',
      schritte: [
        'Griff an der unteren Rolle einhängen, sitzen oder stehen mit leicht gebeugten Knien.',
        'Rücken gerade, Arme gestreckt nach vorne.',
        'Griff zum Bauch ziehen, Schulterblätter zusammen.',
        'Langsam wieder strecken.',
      ],
      tipps: ['Oberkörper bleibt ruhig, kein Schwung nach hinten.', 'Kurz halten, wenn der Griff am Bauch ist.'],
    },
    {
      name: 'Kurzhantel-Rudern einarmig',
      geraet: 'Schrägbank flach, Kurzhantel',
      schritte: [
        'Eine Hand und ein Knie auf die Bank stützen, Rücken gerade.',
        'Hantel mit der anderen Hand hängen lassen.',
        'Hantel zur Hüfte ziehen, Ellbogen nah am Körper.',
        'Langsam ablassen. Nach allen Wiederholungen Seite wechseln.',
      ],
      tipps: ['Nicht den Oberkörper aufdrehen.', 'Pro Satz beide Seiten gleich viele Wiederholungen.'],
    },
    {
      name: 'Vorgebeugtes Rudern an der Smith Machine',
      geraet: 'Smith Machine',
      schritte: [
        'Stange auf Kniehöhe, schulterbreit greifen.',
        'Mit geradem Rücken nach vorne beugen, Knie leicht gebeugt.',
        'Stange zum unteren Bauch ziehen.',
        'Kontrolliert ablassen.',
      ],
      tipps: ['Rücken bleibt die ganze Zeit gerade.', 'Blick schräg nach unten.'],
    },
  ]),
  ...G('Schultern', [
    {
      name: 'Schulterdrücken mit Kurzhanteln',
      geraet: 'Schrägbank, Kurzhanteln',
      schritte: [
        'Schrägbank fast senkrecht stellen und hinsetzen.',
        'Hanteln auf Schulterhöhe, Handflächen nach vorne.',
        'Über den Kopf drücken, bis die Arme fast gestreckt sind.',
        'Langsam zurück auf Schulterhöhe.',
      ],
      tipps: ['Rücken an der Lehne lassen, kein Hohlkreuz.', 'Hanteln oben nicht zusammenschlagen.'],
    },
    {
      name: 'Schulterdrücken an der Smith Machine',
      geraet: 'Smith Machine mit Bank',
      schritte: [
        'Bank fast senkrecht unter die Stange stellen.',
        'Stange etwas breiter als schulterbreit greifen, auf Kinnhöhe.',
        'Nach oben drücken, bis die Arme fast gestreckt sind.',
        'Kontrolliert zurück auf Kinnhöhe.',
      ],
      tipps: ['Kopf bleibt ruhig, die Stange läuft knapp vor dem Gesicht.', 'Bauch anspannen.'],
    },
    {
      name: 'Seitheben mit Kurzhanteln',
      geraet: 'Kurzhanteln',
      schritte: [
        'Aufrecht stehen, Hanteln neben dem Körper.',
        'Arme leicht gebeugt seitlich bis auf Schulterhöhe heben.',
        'Langsam wieder senken.',
      ],
      tipps: ['Nicht höher als Schulterhöhe.', 'Kein Schwung aus dem Oberkörper.'],
    },
    {
      name: 'Seitheben am Kabel',
      geraet: 'Kabelzug von unten',
      schritte: [
        'Seitlich zum Kabel stehen, Griff mit der äusseren Hand fassen.',
        'Arm leicht gebeugt seitlich bis auf Schulterhöhe heben.',
        'Langsam senken. Nach allen Wiederholungen Seite wechseln.',
      ],
      tipps: ['Das Kabel hält die Spannung auch unten, nicht ganz ablegen.', 'Oberkörper bleibt aufrecht.'],
    },
    {
      name: 'Face Pulls',
      geraet: 'Kabelzug, Seil',
      schritte: [
        'Seil oben auf Kopfhöhe einhängen, mit beiden Händen fassen.',
        'Einen Schritt zurück, Arme gestreckt.',
        'Seil zum Gesicht ziehen und die Hände dabei auseinander führen.',
        'Langsam zurück.',
      ],
      tipps: ['Ellbogen bleiben auf Schulterhöhe.', 'Gut für eine gesunde Haltung, leicht beginnen.'],
    },
    {
      name: 'Reverse Flys auf der Schrägbank',
      geraet: 'Schrägbank, Kurzhanteln',
      schritte: [
        'Bäuchlings auf die schräg gestellte Bank legen, Hanteln hängen lassen.',
        'Arme leicht gebeugt seitlich nach oben heben.',
        'Oben Schulterblätter zusammenziehen.',
        'Langsam senken.',
      ],
      tipps: ['Leichte Hanteln reichen.', 'Nacken locker lassen.'],
    },
  ]),
  ...G('Arme', [
    {
      name: 'Bizeps-Curls mit Kurzhanteln',
      geraet: 'Kurzhanteln',
      schritte: [
        'Aufrecht stehen, Hanteln neben dem Körper, Handflächen nach vorne.',
        'Hanteln zu den Schultern beugen.',
        'Langsam wieder strecken.',
      ],
      tipps: ['Ellbogen bleiben am Körper.', 'Kein Schwung aus dem Rücken.'],
    },
    {
      name: 'Hammer-Curls',
      geraet: 'Kurzhanteln',
      schritte: [
        'Aufrecht stehen, Hanteln neben dem Körper, Handflächen zueinander.',
        'Hanteln mit dieser Haltung zu den Schultern beugen.',
        'Langsam wieder strecken.',
      ],
      tipps: ['Handgelenk bleibt gerade.', 'Trainiert auch den Unterarm.'],
    },
    {
      name: 'Bizeps-Curls am Kabel',
      geraet: 'Kabelzug von unten',
      schritte: [
        'Gerade Stange unten einhängen, schulterbreit greifen.',
        'Stange zu den Schultern beugen.',
        'Langsam strecken, ohne das Gewicht abzulegen.',
      ],
      tipps: ['Ellbogen bleiben am Körper.', 'Oben kurz anspannen.'],
    },
    {
      name: 'Trizepsdrücken am Kabel',
      geraet: 'Kabelzug von oben',
      schritte: [
        'Seil oder Stange oben einhängen, nah am Kabel stehen.',
        'Ellbogen seitlich am Körper, Unterarme waagrecht.',
        'Nach unten drücken, bis die Arme gestreckt sind.',
        'Langsam zurück.',
      ],
      tipps: ['Nur die Unterarme bewegen sich.', 'Nicht mit dem Oberkörper nachdrücken.'],
    },
    {
      name: 'Trizeps-Überkopfstrecken am Kabel',
      geraet: 'Kabelzug, Seil',
      schritte: [
        'Seil unten einhängen, mit dem Rücken zum Kabel stehen.',
        'Seil hinter dem Kopf halten, Ellbogen zeigen nach vorne oben.',
        'Arme nach oben strecken.',
        'Langsam zurück hinter den Kopf.',
      ],
      tipps: ['Ellbogen bleiben eng am Kopf.', 'Bauch anspannen, kein Hohlkreuz.'],
    },
    {
      name: 'Dips für den Trizeps',
      geraet: 'Dip Station',
      koerpergewicht: true,
      schritte: [
        'In die Dip Station stützen, Oberkörper aufrecht.',
        'Ellbogen nah am Körper nach hinten beugen.',
        'Absenken, bis die Ellbogen etwa 90 Grad gebeugt sind.',
        'Wieder hochdrücken.',
      ],
      tipps: ['Aufrecht bleiben, dann arbeitet der Trizeps mehr als die Brust.', 'Schultern weg von den Ohren.'],
    },
  ]),
  ...G('Beine', [
    {
      name: 'Beinpresse',
      geraet: '45-Grad-Beinpresse',
      schritte: [
        'Hinsetzen, Füsse schulterbreit in der Mitte der Plattform.',
        'Sicherung lösen und die Plattform kontrolliert Richtung Brust senken.',
        'Wenn die Knie etwa 90 Grad gebeugt sind, wieder wegdrücken.',
        'Oben die Knie nicht ganz durchstrecken.',
      ],
      tipps: ['Unterer Rücken bleibt an der Lehne.', 'Knie zeigen in Richtung Fussspitzen.'],
    },
    {
      name: 'Beinstrecker',
      geraet: 'Beinstrecker',
      schritte: [
        'Sitz so einstellen, dass das Knie auf Höhe der Drehachse ist.',
        'Polster vorne über den Knöcheln.',
        'Beine strecken, oben kurz halten.',
        'Langsam senken.',
      ],
      tipps: ['Nicht mit Schwung arbeiten.', 'An den Griffen festhalten.'],
    },
    {
      name: 'Beinbeuger',
      geraet: 'Beinbeuger',
      schritte: [
        'Gerät einstellen, so dass das Knie auf Höhe der Drehachse ist.',
        'Polster über den Fersen.',
        'Beine beugen, so weit es geht.',
        'Langsam zurück.',
      ],
      tipps: ['Hüfte bleibt auf dem Polster.', 'Langsam zurück bringt mehr als schnell hoch.'],
    },
    {
      name: 'Kniebeugen an der Smith Machine',
      geraet: 'Smith Machine',
      schritte: [
        'Stange auf dem oberen Rücken ablegen, Füsse leicht vor der Stange.',
        'Stange aus den Haken drehen.',
        'Hüfte nach hinten und unten, bis die Oberschenkel etwa waagrecht sind.',
        'Wieder aufrichten.',
      ],
      tipps: ['Knie zeigen in Richtung Fussspitzen.', 'Fersen bleiben am Boden.'],
    },
    {
      name: 'Goblet Squat',
      geraet: 'Kettlebell 16 kg',
      schritte: [
        'Kettlebell mit beiden Händen vor der Brust halten.',
        'Füsse etwas breiter als schulterbreit.',
        'Tief in die Hocke gehen, Ellbogen zwischen den Knien.',
        'Wieder aufrichten.',
      ],
      tipps: ['Brust bleibt aufrecht.', 'Fersen bleiben am Boden.'],
    },
    {
      name: 'Ausfallschritte mit Kurzhanteln',
      geraet: 'Kurzhanteln',
      schritte: [
        'Aufrecht stehen, Hanteln neben dem Körper.',
        'Grossen Schritt nach vorne machen und das hintere Knie Richtung Boden senken.',
        'Über das vordere Bein zurück in den Stand drücken.',
        'Bein wechseln.',
      ],
      tipps: ['Vorderes Knie bleibt über dem Fuss.', 'Oberkörper aufrecht.'],
    },
    {
      name: 'Bulgarian Split Squat',
      geraet: 'Schrägbank flach, Kurzhanteln',
      schritte: [
        'Mit dem Rücken zur Bank stehen, einen Fuss hinten auf die Bank legen.',
        'Vorderes Bein beugen, bis der Oberschenkel etwa waagrecht ist.',
        'Wieder hochdrücken. Nach allen Wiederholungen Bein wechseln.',
      ],
      tipps: ['Ohne Gewicht beginnen, die Übung ist anspruchsvoll.', 'Vorderes Knie zeigt nach vorne.'],
    },
    {
      name: 'Wadenheben an der Beinpresse',
      geraet: '45-Grad-Beinpresse',
      schritte: [
        'In die Beinpresse setzen, nur die Fussballen unten auf der Plattform.',
        'Beine fast gestreckt, Sicherung bleibt eingerastet oder die Plattform gut im Griff.',
        'Fersen senken, dann über die Fussballen wegdrücken.',
      ],
      tipps: ['Volle Bewegung, unten dehnen.', 'Knie nicht ganz durchstrecken.'],
    },
  ]),
  ...G('Gesäss', [
    {
      name: 'Hip Thrust an der Smith Machine',
      geraet: 'Smith Machine, Bank',
      schritte: [
        'Mit dem oberen Rücken an die Bank lehnen, Stange über der Hüfte.',
        'Füsse schulterbreit, Knie gebeugt.',
        'Hüfte nach oben drücken, bis der Körper von Knie bis Schulter gerade ist.',
        'Langsam senken.',
      ],
      tipps: ['Ein Polster oder eine Matte um die Stange schont die Hüfte.', 'Oben das Gesäss fest anspannen.'],
    },
    {
      name: 'Rumänisches Kreuzheben mit Kurzhanteln',
      geraet: 'Kurzhanteln',
      schritte: [
        'Aufrecht stehen, Hanteln vor den Oberschenkeln.',
        'Hüfte nach hinten schieben, Knie leicht gebeugt, Hanteln nah an den Beinen nach unten.',
        'Wenn die Rückseite der Beine gedehnt ist, Hüfte nach vorne zurück in den Stand.',
      ],
      tipps: ['Rücken bleibt gerade.', 'Die Bewegung kommt aus der Hüfte, nicht aus dem Rücken.'],
    },
    {
      name: 'Kettlebell Swing',
      geraet: 'Kettlebell 16 kg',
      schritte: [
        'Füsse etwas breiter als schulterbreit, Kettlebell vor den Füssen.',
        'Kettlebell zwischen die Beine nach hinten schwingen.',
        'Hüfte kräftig nach vorne strecken, die Kettlebell schwingt bis auf Brusthöhe.',
        'Wieder nach hinten schwingen lassen.',
      ],
      tipps: ['Kraft aus der Hüfte, nicht aus den Armen.', 'Rücken bleibt gerade.'],
    },
    {
      name: 'Kickbacks am Kabel',
      geraet: 'Kabelzug von unten',
      schritte: [
        'Fussschlaufe oder Griff am Knöchel, mit dem Gesicht zum Kabel stehen.',
        'Am Gerät festhalten, Oberkörper leicht nach vorne.',
        'Bein gestreckt nach hinten führen.',
        'Langsam zurück. Nach allen Wiederholungen Bein wechseln.',
      ],
      tipps: ['Kein Hohlkreuz.', 'Oben kurz halten.'],
    },
    {
      name: 'Glute Bridge',
      geraet: 'Matte',
      koerpergewicht: true,
      schritte: [
        'Auf den Rücken legen, Knie gebeugt, Füsse hüftbreit.',
        'Hüfte nach oben drücken, bis der Körper von Knie bis Schulter gerade ist.',
        'Langsam senken.',
      ],
      tipps: ['Zusatzgewicht: Kurzhantel oder Scheibe auf die Hüfte legen.', 'Oben Gesäss fest anspannen.'],
    },
  ]),
  ...G('Core', [
    {
      name: 'Situps auf der Situp-Bank',
      geraet: 'Situp-Bank',
      koerpergewicht: true,
      schritte: [
        'Füsse einhaken, Rücken auf der Bank.',
        'Oberkörper kontrolliert aufrollen.',
        'Langsam zurückrollen.',
      ],
      tipps: ['Nicht am Kopf ziehen.', 'Zusatzgewicht: Scheibe vor der Brust halten.'],
    },
    {
      name: 'Bauchroller',
      geraet: 'Bauchroller',
      koerpergewicht: true,
      schritte: [
        'Auf die Knie, Bauchroller unter den Schultern.',
        'Langsam nach vorne rollen, so weit du den Rücken gerade halten kannst.',
        'Mit Bauchspannung zurückrollen.',
      ],
      tipps: ['Kein Hohlkreuz, lieber kürzere Strecke.', 'Auf einer Matte knien.'],
    },
    {
      name: 'Hängendes Knieheben',
      geraet: 'Klimmzugstange',
      koerpergewicht: true,
      schritte: [
        'An die Stange hängen, Arme gestreckt.',
        'Knie zur Brust ziehen.',
        'Langsam wieder senken.',
      ],
      tipps: ['Nicht schwingen.', 'Schwerer: Beine gestreckt heben.'],
    },
    {
      name: 'Kabel-Crunch',
      geraet: 'Kabelzug von oben, Seil',
      schritte: [
        'Seil oben einhängen und vor dem Kabel knien.',
        'Seil neben dem Kopf halten.',
        'Oberkörper nach unten einrollen, Ellbogen Richtung Knie.',
        'Langsam zurück.',
      ],
      tipps: ['Hüfte bleibt ruhig, nur der Oberkörper rollt.', 'Ausatmen beim Einrollen.'],
    },
    {
      name: 'Pallof Press',
      geraet: 'Kabelzug',
      schritte: [
        'Griff auf Brusthöhe einhängen, seitlich zum Kabel stehen.',
        'Griff mit beiden Händen vor der Brust halten.',
        'Arme gerade nach vorne strecken, ohne dass der Oberkörper sich dreht.',
        'Zurück zur Brust. Nach allen Wiederholungen Seite wechseln.',
      ],
      tipps: ['Der Bauch hält gegen den Zug.', 'Lieber leicht und ganz ruhig.'],
    },
    {
      name: 'Russian Twist mit Kettlebell',
      geraet: 'Kettlebell 16 kg, Matte',
      schritte: [
        'Hinsetzen, Knie gebeugt, Oberkörper leicht zurücklehnen.',
        'Kettlebell vor dem Bauch halten.',
        'Oberkörper abwechselnd nach links und rechts drehen.',
      ],
      tipps: ['Rücken bleibt gerade.', 'Leichter: ohne Kettlebell oder mit Kurzhantel.'],
    },
  ]),
]

/** Muskelgruppen in der Reihenfolge der Filter. */
export const MUSKELGRUPPEN = ['Brust', 'Rücken', 'Schultern', 'Arme', 'Beine', 'Gesäss', 'Core']
