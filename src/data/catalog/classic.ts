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
  // Erweiterung K1: mehr Varianten, Eigengewicht und Kettlebell
  ...G('Brust', [
    { name: 'Schrägbankdrücken an der Smith Machine', geraet: 'Smith Machine, Schrägbank', schritte: ['Schrägbank auf etwa 30 Grad unter die Stange stellen.', 'Stange etwas breiter als schulterbreit greifen und aus den Haken drehen.', 'Zur oberen Brust senken.', 'Nach oben drücken, bis die Arme fast gestreckt sind.'], tipps: ['Schulterblätter zusammen und unten lassen.', 'Füsse fest am Boden.'] },
    { name: 'Kurzhantel-Bankdrücken', geraet: 'Schrägbank flach, Kurzhanteln', schritte: ['Mit den Hanteln flach auf die Bank legen.', 'Hanteln neben der Brust, Handflächen nach vorne.', 'Nach oben drücken, bis die Arme fast gestreckt sind.', 'Langsam zurück neben die Brust.'], tipps: ['Ellbogen etwa 45 Grad vom Körper.', 'Die Hanteln erlauben mehr Bewegung als die Stange, nutze sie.'] },
    { name: 'Kurzhantel-Pullover', geraet: 'Schrägbank flach, Kurzhantel', schritte: ['Quer oder längs auf die Bank legen, eine Hantel mit beiden Händen über der Brust.', 'Arme leicht gebeugt in einem Bogen hinter den Kopf senken.', 'Im gleichen Bogen zurück über die Brust.'], tipps: ['Nur so weit, wie es in den Schultern angenehm ist.', 'Bauch anspannen, kein Hohlkreuz.'] },
    { name: 'Diamond-Liegestütz', geraet: 'Matte', koerpergewicht: true, schritte: ['Hände unter der Brust so aufsetzen, dass Daumen und Zeigefinger ein Dreieck bilden.', 'Körper gerade von Kopf bis Fuss.', 'Brust zu den Händen senken.', 'Wieder hochdrücken.'], tipps: ['Ellbogen bleiben nah am Körper.', 'Leichter: auf den Knien.'] },
    { name: 'Liegestütz mit Füssen auf der Bank', geraet: 'Schrägbank flach', koerpergewicht: true, schritte: ['Füsse auf die Bank, Hände etwas breiter als schulterbreit am Boden.', 'Körper gerade halten.', 'Brust Richtung Boden senken.', 'Wieder hochdrücken.'], tipps: ['Betont die obere Brust und die Schultern.', 'Kein Durchhängen in der Hüfte.'] },
    { name: 'Liegestütz breit', geraet: 'Matte', koerpergewicht: true, schritte: ['Hände deutlich breiter als schulterbreit aufsetzen.', 'Körper gerade halten.', 'Brust kontrolliert senken.', 'Wieder hochdrücken.'], tipps: ['Betont die Brust.', 'Schultern weg von den Ohren.'] },
  ]),
  ...G('Rücken', [
    { name: 'Klimmzüge im Untergriff', geraet: 'Klimmzugstange', koerpergewicht: true, schritte: ['Stange schulterbreit greifen, Handflächen zu dir.', 'Mit gestreckten Armen hängen.', 'Hochziehen, bis das Kinn über der Stange ist.', 'Kontrolliert ablassen.'], tipps: ['Trainiert auch den Bizeps stark.', 'Nicht schwingen.'] },
    { name: 'Rudern unter der Smith Machine', geraet: 'Smith Machine', koerpergewicht: true, schritte: ['Stange auf Hüfthöhe einhängen und darunter legen.', 'Stange schulterbreit greifen, Körper gerade, Fersen am Boden.', 'Brust zur Stange ziehen.', 'Langsam ablassen.'], tipps: ['Je tiefer die Stange, desto schwerer.', 'Hüfte nicht durchhängen lassen.'] },
    { name: 'Rudern am Kabel einarmig', geraet: 'Kabelzug von unten', schritte: ['Griff unten einhängen, in Schrittstellung vor das Kabel stellen.', 'Griff mit gestrecktem Arm halten.', 'Griff zur Hüfte ziehen, Ellbogen nah am Körper.', 'Langsam strecken. Nach allen Wiederholungen Seite wechseln.'], tipps: ['Oberkörper dreht nicht mit.', 'Schulterblatt aktiv nach hinten ziehen.'] },
    { name: 'Überzüge am Kabel', geraet: 'Kabelzug von oben', schritte: ['Gerade Stange oder Seil oben einhängen, einen Schritt zurück.', 'Mit leicht nach vorne geneigtem Oberkörper die Stange mit gestreckten Armen halten.', 'Stange in einem Bogen bis zu den Oberschenkeln ziehen.', 'Langsam zurück.'], tipps: ['Arme bleiben fast gestreckt.', 'Spürst du vor allem den breiten Rückenmuskel, stimmt es.'] },
    { name: 'Kettlebell-Rudern', geraet: 'Kettlebell 16 kg, Schrägbank flach', schritte: ['Eine Hand und ein Knie auf die Bank, Rücken gerade.', 'Kettlebell mit der anderen Hand hängen lassen.', 'Zur Hüfte ziehen.', 'Langsam ablassen. Seite wechseln.'], tipps: ['Nicht aufdrehen.', 'Oben kurz halten.'] },
    { name: 'Kettlebell-Kreuzheben', geraet: 'Kettlebell 16 kg', schritte: ['Füsse hüftbreit, Kettlebell zwischen den Füssen.', 'Hüfte nach hinten, Rücken gerade, Griff mit beiden Händen fassen.', 'Aufrichten, bis die Hüfte gestreckt ist.', 'Kontrolliert wieder absetzen.'], tipps: ['Die Kraft kommt aus Beinen und Hüfte.', 'Rücken bleibt die ganze Zeit gerade.'] },
    { name: 'Shrugs mit Kurzhanteln', geraet: 'Kurzhanteln', schritte: ['Aufrecht stehen, Hanteln neben dem Körper.', 'Schultern gerade nach oben zu den Ohren ziehen.', 'Kurz halten und langsam senken.'], tipps: ['Nicht mit den Schultern kreisen.', 'Arme bleiben gestreckt.'] },
  ]),
  ...G('Schultern', [
    { name: 'Arnold Press', geraet: 'Schrägbank, Kurzhanteln', schritte: ['Aufrecht sitzen, Hanteln vor den Schultern, Handflächen zu dir.', 'Beim Hochdrücken die Hände nach aussen drehen.', 'Oben zeigen die Handflächen nach vorne.', 'Auf dem Weg zurück wieder eindrehen.'], tipps: ['Fliessend drehen, nicht ruckartig.', 'Leichter als beim normalen Schulterdrücken beginnen.'] },
    { name: 'Frontheben mit Kurzhanteln', geraet: 'Kurzhanteln', schritte: ['Aufrecht stehen, Hanteln vor den Oberschenkeln.', 'Arme gestreckt vorne bis auf Schulterhöhe heben.', 'Langsam senken.'], tipps: ['Kein Schwung aus dem Rücken.', 'Abwechselnd oder beidseitig möglich.'] },
    { name: 'Kettlebell-Schulterdrücken einarmig', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell an der Schulter halten, Ellbogen vor dem Körper.', 'Bauch und Gesäss anspannen.', 'Gerade über den Kopf drücken.', 'Kontrolliert zurück zur Schulter. Seite wechseln.'], tipps: ['Nicht zur Seite lehnen.', 'Handgelenk gerade halten.'] },
    { name: 'Pike-Liegestütz', geraet: 'Matte', koerpergewicht: true, schritte: ['Aus dem Liegestütz die Hüfte hoch schieben, so dass ein umgekehrtes V entsteht.', 'Kopf zwischen die Hände Richtung Boden senken.', 'Wieder hochdrücken.'], tipps: ['Schwerer: Füsse auf die Bank.', 'Ellbogen zeigen schräg nach hinten.'] },
    { name: 'Kettlebell Halo', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell am Griff verkehrt herum vor der Brust halten.', 'Eng um den Kopf herumführen.', 'Nach jeder Runde Richtung wechseln.'], tipps: ['Bauch anspannen, Oberkörper ruhig.', 'Langsam und kontrolliert.'] },
  ]),
  ...G('Arme', [
    { name: 'Konzentrations-Curls', geraet: 'Schrägbank flach, Kurzhantel', schritte: ['Auf die Bank setzen, Ellbogen innen am Oberschenkel abstützen.', 'Hantel zur Schulter beugen.', 'Langsam strecken. Seite wechseln.'], tipps: ['Oberarm bleibt am Bein.', 'Oben kurz anspannen.'] },
    { name: 'Schrägbank-Curls', geraet: 'Schrägbank, Kurzhanteln', schritte: ['Auf die schräg gestellte Bank zurücklehnen, Arme hängen.', 'Hanteln zu den Schultern beugen.', 'Langsam ganz strecken.'], tipps: ['Die Dehnung unten ist gewollt.', 'Ellbogen bleiben hinten.'] },
    { name: 'Trizeps-Kickbacks', geraet: 'Schrägbank flach, Kurzhantel', schritte: ['Eine Hand und ein Knie auf die Bank, Oberarm parallel zum Boden.', 'Unterarm nach hinten strecken.', 'Langsam zurück. Seite wechseln.'], tipps: ['Oberarm bleibt still.', 'Leichtes Gewicht reicht.'] },
    { name: 'Bankdips', geraet: 'Schrägbank flach', koerpergewicht: true, schritte: ['Hände hinter dir auf die Bankkante, Beine nach vorne.', 'Ellbogen nach hinten beugen und das Gesäss senken.', 'Wieder hochdrücken.'], tipps: ['Rücken nah an der Bank.', 'Schwerer: Beine gestreckt oder Scheibe auf die Oberschenkel.'] },
    { name: 'Trizepsdrücken liegend mit Kurzhanteln', geraet: 'Schrägbank flach, Kurzhanteln', schritte: ['Flach liegen, Hanteln über der Brust, Handflächen zueinander.', 'Nur die Ellbogen beugen und die Hanteln neben den Kopf senken.', 'Wieder strecken.'], tipps: ['Oberarme bleiben senkrecht.', 'Langsam senken.'] },
    { name: 'Hammer-Curls am Kabel mit Seil', geraet: 'Kabelzug von unten, Seil', schritte: ['Seil unten einhängen, Enden mit neutralem Griff fassen.', 'Zu den Schultern beugen.', 'Langsam strecken.'], tipps: ['Ellbogen am Körper.', 'Trainiert Bizeps und Unterarm.'] },
  ]),
  ...G('Beine', [
    { name: 'Kniebeugen mit Körpergewicht', geraet: 'Matte', koerpergewicht: true, schritte: ['Füsse schulterbreit, Arme vor dem Körper.', 'Hüfte nach hinten und unten, bis die Oberschenkel etwa waagrecht sind.', 'Wieder aufrichten.'], tipps: ['Fersen bleiben am Boden.', 'Knie zeigen in Richtung Fussspitzen.'] },
    { name: 'Sprungkniebeugen', geraet: 'Matte', koerpergewicht: true, schritte: ['In die Kniebeuge gehen.', 'Explosiv nach oben springen.', 'Weich landen und direkt in die nächste Kniebeuge.'], tipps: ['Leise landen, über den Vorfuss abrollen.', 'Lieber weniger und sauber.'] },
    { name: 'Step-ups auf die Bank', geraet: 'Schrägbank flach, Kurzhanteln', koerpergewicht: true, schritte: ['Vor der Bank stehen, einen Fuss ganz auf die Bank setzen.', 'Über das obere Bein hochdrücken, bis du auf der Bank stehst.', 'Kontrolliert zurück. Bein wechseln.'], tipps: ['Nicht vom unteren Bein abstossen.', 'Mehr Gewicht: Kurzhanteln in die Hände.'] },
    { name: 'Rückwärts-Ausfallschritte', geraet: 'Matte, Kurzhanteln', koerpergewicht: true, schritte: ['Aufrecht stehen.', 'Grossen Schritt nach hinten, hinteres Knie Richtung Boden.', 'Über das vordere Bein zurück in den Stand. Bein wechseln.'], tipps: ['Schont die Knie mehr als Ausfallschritte nach vorne.', 'Oberkörper aufrecht.'] },
    { name: 'Beinpresse einbeinig', geraet: '45-Grad-Beinpresse', schritte: ['Einen Fuss mittig auf die Plattform.', 'Plattform kontrolliert senken.', 'Wieder wegdrücken, ohne das Knie ganz zu strecken. Bein wechseln.'], tipps: ['Deutlich weniger Gewicht als beidbeinig.', 'Knie bleibt über dem Fuss.'] },
    { name: 'Ausfallschritte an der Smith Machine', geraet: 'Smith Machine', schritte: ['Stange auf dem oberen Rücken, in grosse Schrittstellung gehen.', 'Hinteres Knie Richtung Boden senken.', 'Wieder hochdrücken. Nach allen Wiederholungen Bein wechseln.'], tipps: ['Vorderes Knie über dem Fuss.', 'Oberkörper aufrecht.'] },
    { name: 'Wadenheben an der Smith Machine', geraet: 'Smith Machine, Scheibe', schritte: ['Stange auf dem oberen Rücken, Fussballen auf eine Scheibe.', 'Fersen senken.', 'Über die Fussballen so hoch wie möglich drücken.'], tipps: ['Oben kurz halten.', 'Knie gerade, aber nicht durchgedrückt.'] },
    { name: 'Kettlebell Goblet Ausfallschritt', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell vor der Brust halten.', 'Schritt nach hinten und hinteres Knie senken.', 'Zurück in den Stand. Bein wechseln.'], tipps: ['Brust aufrecht.', 'Kettlebell nah am Körper.'] },
    { name: 'Pistol Squat mit Halt', geraet: 'Smith Machine oder Klimmzugstange als Halt', koerpergewicht: true, schritte: ['Auf einem Bein stehen, mit einer Hand leicht festhalten.', 'Anderes Bein nach vorne strecken.', 'Auf dem Standbein so tief wie möglich gehen.', 'Wieder hochdrücken. Bein wechseln.'], tipps: ['Der Halt hilft nur beim Gleichgewicht.', 'Ferse bleibt am Boden.'] },
  ]),
  ...G('Gesäss', [
    { name: 'Glute Bridge einbeinig', geraet: 'Matte', koerpergewicht: true, schritte: ['Rückenlage, ein Fuss aufgestellt, das andere Bein gestreckt in der Luft.', 'Hüfte über das aufgestellte Bein nach oben drücken.', 'Langsam senken. Bein wechseln.'], tipps: ['Becken bleibt gerade.', 'Oben Gesäss anspannen.'] },
    { name: 'Hip Thrust auf der Bank', geraet: 'Schrägbank flach, Kurzhantel', koerpergewicht: true, schritte: ['Oberen Rücken an die Bank lehnen, Füsse hüftbreit.', 'Hüfte nach oben drücken, bis Knie, Hüfte und Schultern eine Linie bilden.', 'Langsam senken.'], tipps: ['Zusatzgewicht: Kurzhantel oder Scheibe auf die Hüfte.', 'Kinn leicht zur Brust.'] },
    { name: 'Kettlebell Swing einarmig', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell mit einer Hand halten.', 'Zwischen die Beine nach hinten schwingen.', 'Hüfte kräftig strecken, Kettlebell auf Brusthöhe.', 'Nach allen Wiederholungen Hand wechseln.'], tipps: ['Schultern bleiben gerade.', 'Kraft aus der Hüfte.'] },
    { name: 'Pull-Through am Kabel', geraet: 'Kabelzug von unten, Seil', schritte: ['Mit dem Rücken zum Kabel stehen, Seil zwischen den Beinen fassen.', 'Hüfte nach hinten schieben, bis die Beinrückseite gedehnt ist.', 'Hüfte nach vorne strecken und aufrichten.'], tipps: ['Rücken gerade.', 'Arme ziehen nicht, sie halten nur.'] },
    { name: 'Kabel-Abduktion stehend', geraet: 'Kabelzug von unten', schritte: ['Fussschlaufe am äusseren Bein, seitlich zum Kabel stehen.', 'Bein gestreckt seitlich vom Körper weg führen.', 'Langsam zurück. Seite wechseln.'], tipps: ['Oberkörper aufrecht.', 'Kleine, saubere Bewegung.'] },
    { name: 'Rumänisches Kreuzheben einbeinig', geraet: 'Kurzhantel oder Kettlebell', schritte: ['Auf einem Bein stehen, Gewicht in der gegenüberliegenden Hand.', 'Oberkörper nach vorne neigen, freies Bein nach hinten strecken.', 'Wieder aufrichten. Seite wechseln.'], tipps: ['Hüfte bleibt gerade.', 'Standknie leicht gebeugt.'] },
  ]),
  ...G('Core', [
    { name: 'Beinheben auf der Bank', geraet: 'Schrägbank flach', koerpergewicht: true, schritte: ['Rücklings auf die Bank, Hände hinter dem Kopf an der Bank festhalten.', 'Beine gestreckt nach oben führen.', 'Langsam senken, ohne den Boden zu berühren.'], tipps: ['Unterer Rücken bleibt auf der Bank.', 'Leichter: Knie gebeugt.'] },
    { name: 'Hängendes Beinheben', geraet: 'Klimmzugstange', koerpergewicht: true, schritte: ['An die Stange hängen.', 'Beine gestreckt nach vorne oben heben.', 'Langsam senken.'], tipps: ['Nicht schwingen.', 'Schwieriger als Knieheben.'] },
    { name: 'Toes to Bar', geraet: 'Klimmzugstange', koerpergewicht: true, schritte: ['An die Stange hängen.', 'Füsse bis zur Stange heben.', 'Kontrolliert senken.'], tipps: ['Für Fortgeschrittene.', 'Schultern aktiv nach unten ziehen.'] },
    { name: 'Scheibenwischer hängend', geraet: 'Klimmzugstange', koerpergewicht: true, schritte: ['Hängend die Beine bis auf Hüfthöhe heben.', 'Beine kontrolliert nach links und rechts schwenken.'], tipps: ['Für Fortgeschrittene.', 'Leichter: am Boden liegend.'] },
    { name: 'Reverse Crunch auf der Situp-Bank', geraet: 'Situp-Bank', koerpergewicht: true, schritte: ['Kopf oben auf der schrägen Bank, an den Griffen festhalten.', 'Knie zur Brust ziehen und das Becken einrollen.', 'Langsam zurück.'], tipps: ['Das Becken rollt, nicht nur die Beine.', 'Ohne Schwung.'] },
    { name: 'V-Ups', geraet: 'Matte', koerpergewicht: true, schritte: ['Gestreckt auf dem Rücken liegen, Arme über dem Kopf.', 'Oberkörper und Beine gleichzeitig heben, Hände zu den Füssen.', 'Langsam ablegen.'], tipps: ['Leichter: Knie gebeugt.', 'Ausatmen beim Hochkommen.'] },
    { name: 'Dead Bug', geraet: 'Matte', koerpergewicht: true, schritte: ['Rückenlage, Arme nach oben, Knie 90 Grad gebeugt in der Luft.', 'Gegenüberliegenden Arm und Bein langsam strecken.', 'Zurück und Seite wechseln.'], tipps: ['Unterer Rücken bleibt am Boden.', 'Langsam bewegen.'] },
    { name: 'Bird Dog', geraet: 'Matte', koerpergewicht: true, schritte: ['Vierfüsslerstand.', 'Gegenüberliegenden Arm und Bein strecken.', 'Kurz halten, zurück und Seite wechseln.'], tipps: ['Rücken bleibt gerade wie ein Tisch.', 'Becken kippt nicht.'] },
    { name: 'Kabel-Holzhacker', geraet: 'Kabelzug von oben', schritte: ['Griff oben einhängen, seitlich zum Kabel stehen.', 'Griff mit beiden Händen diagonal nach unten zur gegenüberliegenden Hüfte ziehen.', 'Kontrolliert zurück. Seite wechseln.'], tipps: ['Drehung kommt aus dem Rumpf.', 'Füsse bleiben stehen.'] },
    { name: 'Kettlebell Windmill', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell mit einer Hand über den Kopf strecken.', 'Hüfte zur Seite schieben und mit der freien Hand am Bein entlang nach unten gleiten.', 'Wieder aufrichten. Seite wechseln.'], tipps: ['Blick zur Kettlebell.', 'Leicht beginnen.'] },
    { name: 'Turkish Get-up', geraet: 'Kettlebell 16 kg', schritte: ['In Rückenlage die Kettlebell mit einem Arm senkrecht halten.', 'Über Ellbogen und Hand zum Sitzen aufrichten.', 'Hüfte heben, Bein durchziehen und in den Kniestand.', 'Aufstehen und den Weg rückwärts zurück. Seite wechseln.'], tipps: ['Arm mit der Kettlebell bleibt immer senkrecht.', 'Zuerst ohne Gewicht üben.'] },
    { name: 'Bauchroller stehend', geraet: 'Bauchroller', koerpergewicht: true, schritte: ['Aus dem Stand die Hände mit dem Roller zum Boden bringen.', 'Nach vorne rollen, so weit es sauber geht.', 'Zurückrollen und aufrichten.'], tipps: ['Sehr anspruchsvoll, erst kniend sicher sein.', 'Kein Hohlkreuz.'] },
  ]),
]

/** Muskelgruppen in der Reihenfolge der Filter. */
export const MUSKELGRUPPEN = ['Brust', 'Rücken', 'Schultern', 'Arme', 'Beine', 'Gesäss', 'Core']
