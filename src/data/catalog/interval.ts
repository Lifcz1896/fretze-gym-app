import type { Uebung } from './types'

// Katalog Interval: auf die Geräte im Gym abgestimmt (Erklärungen in details.ts oder direkt hier).
type Roh = { name: string; geraet: string; schritte?: string[]; tipps?: string[] }

const L = (gruppe: string, liste: Roh[]): Uebung[] =>
  liste.map((r) => ({ ...r, id: 'int-' + slugify(r.name), art: 'interval', gruppe, platzhalter: false }))

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const INTERVAL: Uebung[] = [
  ...L('Ganzkörper', [
    { name: 'Burpees', geraet: 'Matte' },
    { name: 'Hampelmann', geraet: 'Körpergewicht' },
    { name: 'Mountain Climbers', geraet: 'Matte' },
    { name: 'Kettlebell Swings', geraet: 'Kettlebell 16 kg' },
    { name: 'Bergsteiger seitlich', geraet: 'Matte' },
    { name: 'Thruster mit Kurzhanteln', geraet: 'Kurzhanteln 6 kg' },
    { name: 'Bear Crawl', geraet: 'Matte' },
    { name: 'Sprawls', geraet: 'Matte' },
    { name: 'Man Maker', geraet: 'Kurzhanteln 6 kg' },
    { name: 'Kettlebell Clean and Press', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell zwischen den Füssen, mit einer Hand greifen.', 'Mit Hüftschwung zur Schulter ziehen und auf dem Unterarm ablegen.', 'Über den Kopf drücken.', 'Zurück zur Schulter und nach unten. Nach der Hälfte der Zeit Hand wechseln.'], tipps: ['Kettlebell eng am Körper führen.', 'Bauch anspannen beim Drücken.'] },
    { name: 'Kettlebell Snatch', geraet: 'Kettlebell 16 kg', schritte: ['Wie beim einarmigen Swing nach hinten schwingen.', 'Hüfte explosiv strecken und die Kettlebell in einem Zug über den Kopf führen.', 'Oben mit gestrecktem Arm kurz halten, dann zurückschwingen.'], tipps: ['Nur wenn der einarmige Swing sicher sitzt.', 'Hand oben locker in den Griff schieben, damit die Kugel nicht auf den Unterarm schlägt.'] },
    { name: 'Devil Press', geraet: 'Kurzhanteln 6 kg', schritte: ['Hanteln am Boden, Burpee mit den Händen auf den Hanteln.', 'Aufspringen und die Hanteln aus dem Schwung zwischen den Beinen über den Kopf führen.', 'Zurück zum Boden und wiederholen.'], tipps: ['Rücken gerade beim Schwung.', 'Leichte Hanteln wählen.'] },
    { name: 'Inchworm', geraet: 'Matte', schritte: ['Aus dem Stand nach vorne beugen und die Hände aufsetzen.', 'Mit den Händen in den Liegestütz laufen.', 'Mit den Händen zurück zu den Füssen laufen und aufrichten.'], tipps: ['Knie so gestreckt wie möglich.', 'Ruhig atmen.'] },
    { name: 'Squat Thrust', geraet: 'Matte', schritte: ['In die Hocke, Hände vor den Füssen aufsetzen.', 'Füsse nach hinten in den Liegestütz springen.', 'Zurück in die Hocke springen und aufrichten.'], tipps: ['Wie ein Burpee ohne Sprung.', 'Rumpf im Liegestütz fest.'] },
  ]),
  ...L('Beine', [
    { name: 'Kniebeugen', geraet: 'Körpergewicht' },
    { name: 'Sprungkniebeugen', geraet: 'Körpergewicht' },
    { name: 'Ausfallschritte', geraet: 'Körpergewicht' },
    { name: 'Ausfallschritte gesprungen', geraet: 'Körpergewicht' },
    { name: 'Wandsitzen', geraet: 'Wand' },
    { name: 'Step-ups', geraet: 'Schrägbank flach' },
    { name: 'Sumo-Kniebeugen', geraet: 'Kettlebell 16 kg' },
    { name: 'Glute Bridge', geraet: 'Matte' },
    { name: 'Wadenheben', geraet: 'Körpergewicht' },
    { name: 'Seitliche Ausfallschritte', geraet: 'Körpergewicht' },
    { name: 'Goblet Squat mit Kettlebell', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell vor der Brust halten.', 'Tief in die Hocke gehen.', 'Wieder aufrichten.'], tipps: ['Brust aufrecht.', 'Fersen am Boden.'] },
    { name: 'Skater-Sprünge', geraet: 'Körpergewicht', schritte: ['Auf einem Bein stehen.', 'Seitlich auf das andere Bein springen und weich landen.', 'Hin und her springen.'], tipps: ['Knie bleibt über dem Fuss.', 'Arme schwingen mit.'] },
    { name: 'Bulgarian Split Squat ohne Gewicht', geraet: 'Schrägbank flach', schritte: ['Hinteren Fuss auf die Bank legen.', 'Vorderes Bein beugen, bis der Oberschenkel waagrecht ist.', 'Hochdrücken. Nach der Hälfte der Zeit Bein wechseln.'], tipps: ['Vorderes Knie zeigt nach vorne.', 'Oberkörper aufrecht.'] },
    { name: 'Kettlebell Goblet Ausfallschritte', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell vor der Brust halten.', 'Abwechselnd grosse Schritte nach hinten.', 'Hinteres Knie Richtung Boden.'], tipps: ['Brust aufrecht.', 'Gleichmässiges Tempo.'] },
  ]),
  ...L('Oberkörper', [
    { name: 'Liegestütze', geraet: 'Matte' },
    { name: 'Knie-Liegestütze', geraet: 'Matte' },
    { name: 'Trizeps-Dips', geraet: 'Schrägbank flach' },
    { name: 'Schulterdrücken', geraet: 'Kurzhanteln 6 kg' },
    { name: 'Rudern vorgebeugt', geraet: 'Kurzhanteln 12 kg' },
    { name: 'Pike Push-ups', geraet: 'Matte' },
    { name: 'Plank zu Liegestütz', geraet: 'Matte' },
    { name: 'Bizepscurls', geraet: 'Kurzhanteln 6 kg' },
    { name: 'Seitheben', geraet: 'Kurzhanteln 6 kg' },
    { name: 'Klimmzüge', geraet: 'Klimmzugstange', schritte: ['Stange etwas breiter als schulterbreit greifen.', 'Hochziehen, bis das Kinn über der Stange ist.', 'Kontrolliert ablassen.'], tipps: ['Lieber wenige saubere als viele halbe.', 'Bei Pausen kurz von der Stange gehen.'] },
    { name: 'Rudern unter der Smith Machine', geraet: 'Smith Machine', schritte: ['Stange auf Hüfthöhe, darunter legen und greifen.', 'Körper gerade, Brust zur Stange ziehen.', 'Langsam ablassen.'], tipps: ['Je flacher du liegst, desto schwerer.', 'Hüfte nicht durchhängen.'] },
    { name: 'Renegade Rows', geraet: 'Kurzhanteln 6 kg', schritte: ['Liegestütz mit den Händen auf den Hanteln.', 'Abwechselnd eine Hantel zur Hüfte ziehen.', 'Hüfte bleibt ruhig.'], tipps: ['Füsse breiter für mehr Stabilität.', 'Nicht aufdrehen.'] },
    { name: 'Dips an der Dip Station', geraet: 'Dip Station', schritte: ['In die Dip Station stützen.', 'Absenken, bis die Oberarme waagrecht sind.', 'Hochdrücken.'], tipps: ['Schultern weg von den Ohren.', 'Bei Ermüdung mit den Füssen am Boden helfen.'] },
    { name: 'Kettlebell High Pull', geraet: 'Kettlebell 16 kg', schritte: ['Kettlebell mit beiden Händen vor den Beinen.', 'Hüfte strecken und die Kettlebell bis zur Brust ziehen, Ellbogen hoch.', 'Kontrolliert senken.'], tipps: ['Kraft kommt aus der Hüfte.', 'Rücken gerade.'] },
  ]),
  ...L('Core', [
    { name: 'Plank', geraet: 'Matte' },
    { name: 'Seitstütz', geraet: 'Matte' },
    { name: 'Crunches', geraet: 'Matte' },
    { name: 'Russian Twists', geraet: 'Matte, Kurzhantel' },
    { name: 'Beinheben', geraet: 'Matte' },
    { name: 'Hollow Hold', geraet: 'Matte' },
    { name: 'Fahrrad-Crunches', geraet: 'Matte' },
    { name: 'Dead Bug', geraet: 'Matte' },
    { name: 'Superman', geraet: 'Matte' },
    { name: 'Plank-Schulterklopfen', geraet: 'Matte' },
    { name: 'Situps auf der Situp-Bank', geraet: 'Situp-Bank', schritte: ['Füsse einhaken.', 'Oberkörper aufrollen.', 'Langsam zurück.'], tipps: ['Nicht am Kopf ziehen.', 'Gleichmässiges Tempo.'] },
    { name: 'Bauchroller', geraet: 'Bauchroller, Matte', schritte: ['Auf die Knie, Roller unter den Schultern.', 'Nach vorne rollen, solange der Rücken gerade bleibt.', 'Zurückrollen.'], tipps: ['Kein Hohlkreuz.', 'Kürzere Strecke ist völlig in Ordnung.'] },
    { name: 'Hängendes Knieheben', geraet: 'Klimmzugstange', schritte: ['An die Stange hängen.', 'Knie zur Brust ziehen.', 'Langsam senken.'], tipps: ['Nicht schwingen.', 'Bei Pausen von der Stange gehen.'] },
    { name: 'V-Ups', geraet: 'Matte', schritte: ['Gestreckt auf dem Rücken liegen.', 'Oberkörper und Beine gleichzeitig heben.', 'Langsam ablegen.'], tipps: ['Leichter mit gebeugten Knien.', 'Ausatmen beim Hochkommen.'] },
    { name: 'Flutter Kicks', geraet: 'Matte', schritte: ['Rückenlage, Beine gestreckt leicht über dem Boden.', 'Beine abwechselnd klein auf und ab bewegen.'], tipps: ['Unterer Rücken bleibt am Boden.', 'Hände unter das Gesäss, wenn nötig.'] },
  ]),
]
