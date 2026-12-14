import type { Uebung } from './types'

// Katalog Mobility: Matte, Black-Roll, Bank und Stange (Erklärungen in details.ts oder direkt hier).
type Roh = { name: string; geraet: string; schritte?: string[]; tipps?: string[] }

const L = (gruppe: string, liste: Roh[]): Uebung[] =>
  liste.map((r) => ({ ...r, id: 'mob-' + slugify(r.name), art: 'mobility', gruppe, platzhalter: false }))

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const MOBILITY: Uebung[] = [
  ...L('Hüfte', [
    { name: 'Hüftbeuger-Dehnung', geraet: 'Matte' },
    { name: '90/90 Hüftrotation', geraet: 'Matte' },
    { name: 'Taubenhaltung', geraet: 'Matte' },
    { name: 'Tiefe Hocke halten', geraet: 'Körpergewicht' },
    { name: 'Hüftkreisen im Vierfüssler', geraet: 'Matte' },
    { name: 'Froschdehnung', geraet: 'Matte' },
    { name: 'Seitlicher Ausfallschritt halten', geraet: 'Körpergewicht' },
    { name: 'Glute-Dehnung liegend', geraet: 'Matte' },
    { name: 'Couch Stretch', geraet: 'Matte, Bank oder Wand', schritte: ['Ein Knie auf die Matte vor der Bank, den Fussrücken hinten auf die Bank legen.', 'Anderen Fuss vorne aufstellen.', 'Oberkörper aufrichten und das Gesäss anspannen, bis vorne in der Hüfte und im Oberschenkel eine Dehnung kommt.', 'Halten, ruhig atmen. Seite wechseln nach der Hälfte der Zeit.'], tipps: ['Kein Hohlkreuz, Becken leicht nach hinten kippen.', 'Ein Polster unter das Knie legen.'] },
    { name: 'Adduktoren-Wippen', geraet: 'Matte', schritte: ['Vierfüsslerstand, ein Bein gestreckt zur Seite.', 'Gesäss langsam Richtung Fersen schieben, bis innen im Oberschenkel eine Dehnung kommt.', 'Zurück nach vorne und wiederholen. Seite wechseln.'], tipps: ['Rücken bleibt gerade.', 'Ruhig und rhythmisch.'] },
    { name: 'Black-Roll Gesäss', geraet: 'Black-Roll', schritte: ['Auf die Rolle sitzen, einen Fuss auf das andere Knie legen.', 'Zur Seite des angewinkelten Beins kippen.', 'Langsam vor und zurück rollen. Seite wechseln.'], tipps: ['Langsam rollen, etwa 2 bis 3 cm pro Sekunde.', 'Druckpunkte kurz halten und weiteratmen.'] },
  ]),
  ...L('Schultern', [
    { name: 'Armkreisen', geraet: 'Körpergewicht' },
    { name: 'Wandengel', geraet: 'Wand' },
    { name: 'Brustdehnung am Türrahmen', geraet: 'Türrahmen oder Smith Machine' },
    { name: 'Faden einfädeln', geraet: 'Matte' },
    { name: 'Schulterblatt-Liegestütze', geraet: 'Matte' },
    { name: 'Trizeps-Dehnung', geraet: 'Körpergewicht' },
    { name: 'Querdehnung Schulter', geraet: 'Körpergewicht' },
    { name: 'Hängen an der Stange', geraet: 'Klimmzugstange', schritte: ['Stange schulterbreit greifen.', 'Locker hängen lassen, Füsse dürfen den Boden berühren.', 'Ruhig atmen und die Schultern sanft öffnen lassen.'], tipps: ['Bei Schmerzen in der Schulter abbrechen.', 'Leichter: Füsse am Boden, Knie gebeugt.'] },
    { name: 'Y-T-W liegend', geraet: 'Matte', schritte: ['Bäuchlings liegen, Stirn auf einem Handtuch.', 'Arme in Y-Form heben und kurz halten.', 'Dann T-Form, dann W-Form mit gebeugten Ellbogen.', 'Wiederholen.'], tipps: ['Daumen zeigen nach oben.', 'Schulterblätter nach hinten unten ziehen.'] },
    { name: 'Black-Roll Latissimus', geraet: 'Black-Roll', schritte: ['Seitlich liegen, Rolle unter der Achsel, Arm über den Kopf gestreckt.', 'Langsam Richtung Rippen und zurück rollen.', 'Seite wechseln.'], tipps: ['Oberkörper leicht nach vorne oder hinten drehen, um andere Stellen zu treffen.', 'Langsam rollen.'] },
  ]),
  ...L('Wirbelsäule', [
    { name: 'Katze-Kuh', geraet: 'Matte' },
    { name: 'Kindhaltung', geraet: 'Matte' },
    { name: 'Kobra', geraet: 'Matte' },
    { name: 'Rotation im Sitzen', geraet: 'Matte' },
    { name: 'Offenes Buch', geraet: 'Matte' },
    { name: 'Weltbeste Dehnung', geraet: 'Matte' },
    { name: 'Jefferson Curl leicht', geraet: 'Kurzhantel 6 kg oder ohne' },
    { name: 'Black-Roll Brustwirbelsäule strecken', geraet: 'Black-Roll', schritte: ['Rolle quer unter die Brustwirbelsäule legen, Hände stützen den Kopf.', 'Über die Rolle nach hinten strecken.', 'Rolle eine Handbreite verschieben und wiederholen.'], tipps: ['Nicht unter die Lendenwirbelsäule rollen.', 'Gesäss bleibt am Boden.'] },
    { name: 'McGill Curl-up', geraet: 'Matte', schritte: ['Rückenlage, ein Bein gestreckt, das andere aufgestellt.', 'Hände unter den unteren Rücken.', 'Kopf und Schultern nur wenig anheben und 8 bis 10 Sekunden halten.', 'Ablegen und wiederholen.'], tipps: ['Nacken bleibt lang, kein Kinn zur Brust.', 'Teil der «Big 3» nach Stuart McGill.'] },
    { name: 'Bird Dog', geraet: 'Matte', schritte: ['Vierfüsslerstand.', 'Gegenüberliegenden Arm und Bein strecken und 8 bis 10 Sekunden halten.', 'Zurück und Seite wechseln.'], tipps: ['Rücken bleibt flach wie ein Tisch.', 'Teil der «Big 3» nach Stuart McGill.'] },
    { name: 'Seitstütz', geraet: 'Matte', schritte: ['Seitlich auf den Unterarm stützen, Knie oder Füsse übereinander.', 'Hüfte heben, bis der Körper gerade ist.', 'Halten, dann Seite wechseln.'], tipps: ['Leichter: auf den Knien.', 'Teil der «Big 3» nach Stuart McGill.'] },
  ]),
  ...L('Beine', [
    { name: 'Oberschenkel-Rückseite stehend', geraet: 'Körpergewicht' },
    { name: 'Quadrizeps-Dehnung', geraet: 'Körpergewicht' },
    { name: 'Waden-Dehnung an der Wand', geraet: 'Wand' },
    { name: 'Herabschauender Hund', geraet: 'Matte' },
    { name: 'Knöchelmobilisation', geraet: 'Wand' },
    { name: 'Adduktoren-Dehnung', geraet: 'Matte' },
    { name: 'Frosch-Hocke', geraet: 'Matte' },
    { name: 'Halbspagat', geraet: 'Matte', schritte: ['Aus dem Kniestand ein Bein nach vorne strecken, Ferse am Boden.', 'Hüfte nach hinten über das hintere Knie schieben.', 'Mit geradem Rücken nach vorne beugen, bis hinten im Oberschenkel eine Dehnung kommt.', 'Halten. Seite wechseln.'], tipps: ['Fussspitze zieht zu dir.', 'Rücken gerade statt rund.'] },
    { name: 'PNF-Dehnung Oberschenkel-Rückseite', geraet: 'Matte', schritte: ['Rückenlage, ein Bein gestreckt nach oben, mit den Händen am Oberschenkel halten.', 'Bis zur Dehnung ziehen, dann 5 Sekunden das Bein gegen die Hände drücken.', 'Entspannen und das Bein etwas weiter heranziehen.', 'Zwei bis drei Mal wiederholen. Seite wechseln.'], tipps: ['Anspannen mit etwa halber Kraft.', 'Gestützt auf Studien zum PNF-Dehnen (Anspannen–Entspannen).'] },
    { name: 'Pancake-Dehnung', geraet: 'Matte', schritte: ['Mit weit gegrätschten Beinen sitzen.', 'Becken nach vorne kippen und mit geradem Rücken nach vorne lehnen.', 'Halten und mit jedem Ausatmen etwas tiefer gehen.'], tipps: ['Knie und Zehen zeigen nach oben.', 'Erhöht sitzen (z.B. auf der Black-Roll) macht es leichter.'] },
    { name: 'Black-Roll Oberschenkel vorne', geraet: 'Black-Roll', schritte: ['Bäuchlings, Rolle unter den Oberschenkeln, auf die Unterarme stützen.', 'Langsam von der Hüfte bis über dem Knie rollen.'], tipps: ['Für mehr Druck ein Bein über das andere legen.', 'Nicht über die Kniescheibe rollen.'] },
    { name: 'Black-Roll Waden', geraet: 'Black-Roll', schritte: ['Sitzen, Rolle unter den Waden, Hände hinter dem Körper.', 'Gesäss anheben und langsam von der Ferse bis unter das Knie rollen.'], tipps: ['Füsse nach innen und aussen drehen.', 'Langsam rollen.'] },
  ]),
]
