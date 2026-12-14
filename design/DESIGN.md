# Design-System Fretze Gym App

Stilrichtung: **Kreide & Stahl, hell**. Ruhig, reduziert, gut lesbar im Gym.
Vorschau: https://claude.ai/artifact/SzngH1ULreBjb661GwPgQ2

## Grundsätze

- Alle Werte kommen aus `src/styles/tokens.css` (CSS-Variablen). Keine Farben, Grössen oder Abstände direkt in Komponenten.
- Eine Hauptaktion pro Screen. Sie ist der einzige gefüllte Knopf.
- Flächen werden mit Haarlinien und Abstand gegliedert, nicht mit grauen Kärtchen.
- Touch-Ziele mindestens 48 px, Hauptknöpfe 56 px.
- Zwei Darstellungen: **Hell** (Standard) und **Navy**. Jedes Mitglied wählt selbst im Profil, die Wahl wird im Profil gespeichert. Umgeschaltet wird nur über die Tokens (`<html data-theme="navy">`), Komponenten kennen keine Farben.
- Kontrast nach WCAG AA: Text mindestens 4.5:1, Bedienelemente und Balken mindestens 3:1.
- Neue Komponenten werden zuerst vorgeschlagen und erst nach Freigabe gebaut.

## Farben

| Token | Hell | Navy | Verwendung |
|---|---|---|---|
| `--c-bg` | `#ffffff` | `#18203a` | Hintergrund der App |
| `--c-surface` | `#e4e4e4` | `#2a3352` | Haarlinien, inaktive Flächen |
| `--c-ink` | `#18203a` | `#ffffff` | Text, Titel, Hauptknopf |
| `--c-num` | `#000000` | `#ffffff` | Grosse Zahlen (Timer, Gewicht, Wiederholungen) |
| `--c-muted` | `#5a5f6e` (6.4:1) | `#a3a9ba` (6.8:1) | Nebentext, Beschriftungen, inaktive Tabs |
| `--c-border` | `#7a7f8d` (4.0:1) | `#7680a0` (4.1:1) | Rand von Eingabefeldern und Nebenknöpfen |
| `--c-on-ink` | `#ffffff` | `#18203a` | Text auf dem Hauptknopf |

### Signalfarben (nur im Timer)

| Phase | Etikett Hell (Fläche / Schrift) | Balken Hell | Etikett Navy (Fläche / Schrift) | Balken Navy |
|---|---|---|---|---|
| Belastung | `#f0a840` / `#000000` (10.4:1) | `#b8730a` (3.8:1) | `#f0a840` / `#000000` | `#f0a840` (7.9:1) |
| Pause | `#8fa6d6` / `#000000` (8.6:1) | `#4f74b8` (4.6:1) | `#8fa6d6` / `#000000` | `#8fa6d6` (6.6:1) |
| Rundenpause | `#18203a` / `#ffffff` (16.1:1) | `#18203a` | `#e4e4e4` / `#000000` | `#e4e4e4` (12.6:1) |

Tokens: `--c-work`, `--c-work-text`, `--c-work-bar`, analog `--c-rest-*` und `--c-round-*`. Die hellen Töne (Amber, Hellblau) werden in der hellen Darstellung nie als Schriftfarbe auf Weiss verwendet, weil der Kontrast dafür zu tief ist.

### Umschalter

Im Profil: Segment-Tabs „Hell“ und „Navy“. Die Wahl gilt sofort und bleibt gespeichert. Auch die Statusleiste von iOS (`theme-color`) passt sich an.

## Schrift

Beide Schriften sind frei (SIL Open Font License) und werden als `woff2` lokal mitgeliefert. Keine Schriften aus dem Netz.

- **Instrument Serif** (Regular und Italic): Screen-Titel, Übungsnamen, Workout-Namen, Phasen-Etikett (kursiv).
- **Barlow Condensed** (500, 600): Zahlen, Beschriftungen, Knöpfe, Tabs.

| Token | Grösse | Schrift | Verwendung |
|---|---|---|---|
| `--fs-timer` | `clamp(112px, 36vw, 168px)` | Barlow 600 | Restzeit im Timer |
| `--fs-title` | 30px | Serif | Screen-Titel |
| `--fs-name` | 26px | Serif | Aktuelle Übung, Phasen-Etikett |
| `--fs-row` | 22px | Serif | Einträge in Listen |
| `--fs-input` | 32px | Barlow 600 | Zahlen in Eingabefeldern |
| `--fs-button` | 19px | Barlow 600 | Knöpfe |
| `--fs-body` | 17px | Barlow 500 | Sets, Werte, Fliesstext |
| `--fs-label` | 15px | Barlow 500 | Beschriftungen, Tabs, Metadaten |

Zahlen immer mit `font-variant-numeric: tabular-nums`, damit der Timer beim Zählen nicht wackelt. Dezimaltrennzeichen ist der Punkt (62.5 kg).

## Abstände, Ecken, Linien

- Abstands-Skala (4-px-Raster): `--sp-1` 4px, `--sp-2` 8px, `--sp-3` 12px, `--sp-4` 16px, `--sp-5` 20px, `--sp-6` 24px, `--sp-8` 32px, `--sp-12` 48px.
- Seitenrand: `--sp-5` (20px), plus `env(safe-area-inset-*)` für Notch und Home-Balken.
- Ecken (seit Design-Runde D1, "Kreide & Stahl"): `--radius-s` 10px (Etiketten, Kalendertage), `--radius-m` 13px (kleine Knöpfe), `--radius-l` 16px (Buttons, Felder, Hinweise), `--radius-xl` 20px (Gruppen), `--radius-xxl` 22px (grosse Karte), `--radius-rund` für Pillen, Balken und runde Knöpfe.
- Kreidegrau-Flächen: `--c-kreide`, `--c-kreide-knopf`, `--c-kreide-aktiv`, `--c-kreide-druck` (je Hell und Navy).
- Bewegung: Druck federt mit `--ease-feder`; Dauer und Skalierung nur aus Tokens. Bei "Bewegung reduzieren" ist alles statisch.
- Linien: `--line` 1px `--c-surface` als Trenner. Keine Schatten in der App.

## Icons

Ein Icon-Set, einheitliche Strichstärke 1.5, Grösse 24px in der Tab-Leiste. Vorschlag: Phosphor Icons, lokal gebündelt. Das ist eine Abhängigkeit und wird in Phase 1 zur Freigabe vorgelegt. Icons nie ohne Beschriftung als einziges Bedienelement.

## Basis-Komponenten

**Button**
- *Primär*: Fläche `--c-ink`, Schrift `--c-on-ink`, Höhe 56px, volle Breite, unten im Screen. Genau einer pro Screen.
- *Sekundär*: transparent, Rand 1px `--c-border`, Schrift `--c-ink`, Höhe 56px.
- *Text-Aktion* (z. B. „+ Set hinzufügen“): nur Schrift `--c-ink`, Trefferfläche mindestens 48px.
- Gedrückt: leicht verkleinert (`scale(0.98)`). Deaktiviert: Fläche `--c-surface`, Schrift `--c-muted`.

**Liste / Zeile** (ersetzt die Karte)
- Mindesthöhe 62px, Titel in Serif `--fs-row`, darunter Metadaten in `--fs-label` `--c-muted`, rechts ein Pfeil.
- Trenner: Haarlinie unter jeder Zeile.
- Eine echte Karte (Fläche mit Rand) gibt es nur, wenn sie eine klare Hierarchie zeigt. Neue Fälle zuerst vorschlagen.

**Eingabefeld**
- Beschriftung oberhalb in `--fs-label` `--c-muted`. Nie Platzhalter als Beschriftung.
- Feld: Höhe 56px, Rand 1px `--c-border`, Zahl zentriert in `--fs-input` `--c-num`.
- Aktives Feld: Rand 2px `--c-ink`. Fehler: Text unter dem Feld.
- Numerische Tastatur (`inputmode="decimal"` bzw. `"numeric"`).

**Tab**
- *Tab-Leiste unten*: Training, Timer, Profil. Icon plus Beschriftung, aktiv `--c-ink`, inaktiv `--c-muted`, Haarlinie oben.
- *Segment-Tabs oben* (Classic, Interval, Mobility): Text in Barlow 600, aktiv mit 2px-Linie unten in `--c-ink`.

**Timer-Anzeige**
- Oben: Runde und Übung in `--fs-label` (z. B. „Runde 2 / 4“, „Übung 3 / 6“).
- Phasen-Etikett: Serif kursiv auf Signalfarbe (siehe Tabelle).
- Restzeit: `--fs-timer`, `--c-num`, aus 2 m lesbar.
- Fortschrittsbalken: 6px hoch, Farbe der Phase (Balken-Ton).
- Aktuelle Übung in Serif `--fs-name`, darunter „Danach: …“ in `--c-muted`.
- Unten: Pause als Primärknopf.
- Hinweis bei fehlendem Wake Lock: eine Zeile oberhalb der Restzeit, Text `--c-ink` auf `--c-surface`. Wird in Phase 2 als Komponente vorgeschlagen.

## Was nicht vorkommt

Keine Verläufe, keine Schatten, kein Orange, keine externen Schriften oder Bilder, keine Animationen ausser kurzen Zustandswechseln (unter `prefers-reduced-motion` ganz aus).
